"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface CompleteProfileState {
  status: "idle" | "error";
  message: string | null;
}

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const MAX_NAME_LENGTH = 150;
const MAX_PHONE_LENGTH = 30;

export async function completeProfile(
  _prevState: CompleteProfileState,
  formData: FormData,
): Promise<CompleteProfileState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");

  if (!fullName) {
    return { status: "error", message: "Please enter your full name." };
  }
  if (fullName.length > MAX_NAME_LENGTH) {
    return {
      status: "error",
      message: `Full name must be ${MAX_NAME_LENGTH} characters or fewer.`,
    };
  }
  if (phone.length > MAX_PHONE_LENGTH) {
    return {
      status: "error",
      message: `Phone number must be ${MAX_PHONE_LENGTH} characters or fewer.`,
    };
  }
  if (!password || !confirmPassword) {
    return { status: "error", message: "Please fill in both password fields." };
  }
  if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
    return {
      status: "error",
      message: `Password must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH} characters.`,
    };
  }
  if (password !== confirmPassword) {
    return { status: "error", message: "Passwords do not match." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      status: "error",
      message: "Your invitation session has expired. Please ask an administrator for a new invitation.",
    };
  }

  const { data: profile, error: profileLookupError } = await supabase
    .from("profiles")
    .select("id, full_name")
    .eq("id", user.id)
    .maybeSingle();

  if (profileLookupError || !profile) {
    return {
      status: "error",
      message: "Your member profile could not be found. Please contact an administrator.",
    };
  }

  if (profile.full_name?.trim()) {
    redirect("/dashboard");
  }

  // Auth and public.profiles cannot be updated in one transaction. Password
  // goes first so a failed profile write leaves this page reachable. On a
  // retry, Supabase may return `same_password`; that means the first step of
  // the previous attempt succeeded, so it is safe to continue the profile
  // update rather than permanently blocking onboarding.
  try {
    const { error: passwordError } = await supabase.auth.updateUser({ password });
    if (passwordError && passwordError.code !== "same_password") {
      return {
        status: "error",
        message: "Could not set your password. Please try again.",
      };
    }
  } catch {
    return {
      status: "error",
      message: "Could not set your password. Please try again.",
    };
  }

  try {
    const { data: updatedProfile, error: updateError } = await supabase
      .from("profiles")
      .update({
        full_name: fullName,
        phone: phone || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)
      .select("id")
      .maybeSingle();

    if (updateError || !updatedProfile) {
      return {
        status: "error",
        message: "Your password was saved, but your profile could not be completed. Please submit the form again.",
      };
    }
  } catch {
    return {
      status: "error",
      message: "Your password was saved, but your profile could not be completed. Please submit the form again.",
    };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}
