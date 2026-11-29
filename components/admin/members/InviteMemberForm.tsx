"use client";

import { useActionState } from "react";
import Button from "@/components/ui/Button";
import {
  inviteMember,
  type InviteMemberState,
} from "@/app/admin/members/actions";

const INITIAL_STATE: InviteMemberState = { status: "idle", message: null };

const FIELD_STYLES =
  "w-full rounded-sm border border-[#E8E8E8] bg-white px-4 py-2.5 text-sm text-[#111111] transition-colors duration-300 placeholder:text-[#666666] focus:border-[#C8A928] focus:outline-none focus:ring-1 focus:ring-[#C8A928]";

export default function InviteMemberForm() {
  const [state, formAction, isPending] = useActionState(inviteMember, INITIAL_STATE);

  if (state.status === "success") {
    return (
      <div className="rounded-sm border border-[#E8E8E8] bg-[#F8F8F6] px-5 py-6 text-center">
        <p className="text-sm leading-relaxed text-[#111111]">{state.message}</p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => window.location.reload()} variant="outline">
            Invite Another Member
          </Button>
          <Button href="/admin/members">View Members</Button>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#111111]">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          required
          className={FIELD_STYLES}
          placeholder="member@example.com"
        />
        <p className="mt-1.5 text-xs leading-relaxed text-[#666666]">
          The member will receive a secure link to choose their own password and complete their
          profile.
        </p>
      </div>

      <div aria-live="polite">
        {state.status === "error" && state.message && (
          <p role="alert" className="text-sm text-red-600">
            {state.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
        {isPending ? "Sending Invitation..." : "Send Invitation"}
      </Button>
    </form>
  );
}
