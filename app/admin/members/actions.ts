"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/supabase/current-user";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSiteUrl } from "@/lib/site-url";
import type { UserRole } from "@/types/profile";

export interface MemberActionResult {
  status: "success" | "error";
  message: string;
}

const VALID_ROLES: UserRole[] = ["member", "admin"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

export interface InviteMemberState {
  status: "idle" | "success" | "error";
  message: string | null;
}

/**
 * Sends or re-sends a Supabase invitation to a member.
 *
 * The privileged client is deliberately not created until the normal
 * cookie-backed client has verified both the caller's identity and their
 * application role. Supabase's existing auth.users trigger creates the
 * profiles row with role=member; this action never creates a profile and
 * never accepts a role or password.
 */
export async function inviteMember(
  _prevState: InviteMemberState,
  formData: FormData,
): Promise<InviteMemberState> {
  const { user, profile } = await getCurrentUser();
  if (!user || profile?.role !== "admin") {
    return {
      status: "error",
      message: "You must be an admin to invite members.",
    };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return {
      status: "error",
      message: "Please enter a valid email address.",
    };
  }

  let adminClient: ReturnType<typeof createAdminClient>;
  try {
    // Do not move this above the authenticated admin check.
    adminClient = createAdminClient();
  } catch {
    return {
      status: "error",
      message: "Member invitations are not configured yet. Please contact the site administrator.",
    };
  }

  try {
    const { error } = await adminClient.auth.admin.inviteUserByEmail(email, {
      redirectTo: `${getSiteUrl()}/auth/confirm`,
    });

    if (error) {
      switch (error.code) {
        case "email_exists":
        case "user_already_exists":
          return {
            status: "error",
            message: "An account already exists for this email address.",
          };
        case "email_address_invalid":
        case "validation_failed":
          return {
            status: "error",
            message: "Please enter a valid email address.",
          };
        case "over_email_send_rate_limit":
        case "over_request_rate_limit":
          return {
            status: "error",
            message: "Too many invitations have been sent. Please wait a few minutes and try again.",
          };
        case "email_address_not_authorized":
          return {
            status: "error",
            message: "Email delivery is not configured for this address. Please contact the site administrator.",
          };
        case "email_provider_disabled":
        case "signup_disabled":
          return {
            status: "error",
            message: "Member invitations are currently unavailable. Please contact the site administrator.",
          };
        default:
          return {
            status: "error",
            message: "The invitation could not be sent. Please try again.",
          };
      }
    }
  } catch {
    return {
      status: "error",
      message: "The invitation could not be sent. Please try again.",
    };
  }

  revalidatePath("/admin/members");

  return {
    status: "success",
    message: "Invitation sent. If this member was already invited, a fresh invitation was sent.",
  };
}

/**
 * Promotes or demotes a member's role.
 *
 * The normal RLS-scoped client can only UPDATE its own profiles row (the
 * only UPDATE policy on profiles is "own row" — confirmed live, no
 * admin-scoped UPDATE policy exists), so the actual write is delegated to
 * the `update_member_role` SECURITY DEFINER RPC. That RPC independently
 * re-checks is_admin() and blocks self-changes itself — the checks in this
 * function are a fast-fail UX layer (clearer error messages, no round trip
 * for a no-op), not the real authorization backstop. The existing
 * trg_prevent_profile_protected_field_changes trigger and the profiles RLS
 * policies are untouched by this feature.
 */
export async function updateMemberRole(
  memberId: string,
  newRole: UserRole,
): Promise<MemberActionResult> {
  const { user, profile } = await getCurrentUser();
  if (!user || profile?.role !== "admin") {
    return { status: "error", message: "You must be an admin to perform this action." };
  }

  if (!memberId || typeof memberId !== "string") {
    return { status: "error", message: "Invalid member." };
  }

  if (!VALID_ROLES.includes(newRole)) {
    return { status: "error", message: "Invalid role." };
  }

  if (memberId === user.id) {
    return { status: "error", message: "You can't change your own role." };
  }

  const supabase = await createClient();

  const { data: target, error: fetchError } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("id", memberId)
    .maybeSingle();

  if (fetchError) {
    return { status: "error", message: "Could not look up this member. Please try again." };
  }
  if (!target) {
    return { status: "error", message: "Member not found." };
  }

  if (target.role === newRole) {
    return {
      status: "success",
      message: newRole === "admin" ? "Already an admin." : "Already a member.",
    };
  }

  const { error: rpcError } = await supabase.rpc("update_member_role", {
    target_id: memberId,
    new_role: newRole,
  });

  if (rpcError) {
    return {
      status: "error",
      message: rpcError.message || "Could not update role. Please try again.",
    };
  }

  revalidatePath("/admin/members");

  return {
    status: "success",
    message: newRole === "admin" ? "Member promoted to admin." : "Admin demoted to member.",
  };
}
