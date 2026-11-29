"use client";

import { useActionState, useState } from "react";
import Button from "@/components/ui/Button";
import { EyeIcon, EyeOffIcon } from "@/components/ui/icons";
import {
  completeProfile,
  type CompleteProfileState,
} from "@/app/complete-profile/actions";

const INITIAL_STATE: CompleteProfileState = { status: "idle", message: null };

const FIELD_STYLES =
  "w-full rounded-sm border border-[#E8E8E8] bg-white px-4 py-2.5 text-sm text-[#111111] transition-colors duration-300 placeholder:text-[#666666] focus:border-[#C8A928] focus:outline-none focus:ring-1 focus:ring-[#C8A928]";
const READONLY_FIELD_STYLES =
  "w-full rounded-sm border border-[#E8E8E8] bg-[#F8F8F6] px-4 py-2.5 text-sm text-[#666666]";

export default function CompleteProfileForm({ email }: { email: string }) {
  const [state, formAction, isPending] = useActionState(completeProfile, INITIAL_STATE);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#111111]">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          disabled
          readOnly
          className={READONLY_FIELD_STYLES}
        />
        <p className="mt-1.5 text-xs text-[#666666]">This is the email address that was invited.</p>
      </div>

      <div>
        <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-[#111111]">
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          maxLength={150}
          required
          className={FIELD_STYLES}
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-[#111111]">
          Phone Number <span className="font-normal text-[#666666]">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          placeholder="e.g. 012-345 6789"
          className={FIELD_STYLES}
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium text-[#111111]">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
            className={`${FIELD_STYLES} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Hide passwords" : "Show passwords"}
            aria-pressed={showPassword}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666] transition-colors duration-300 hover:text-[#C8A928]"
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
        <p className="mt-1.5 text-xs text-[#666666]">Must be 8–128 characters.</p>
      </div>

      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-medium text-[#111111]"
        >
          Confirm Password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          minLength={8}
          maxLength={128}
          required
          className={FIELD_STYLES}
        />
      </div>

      <div aria-live="polite">
        {state.status === "error" && state.message && (
          <p role="alert" className="text-sm text-red-600">
            {state.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? "Completing Profile..." : "Complete Profile"}
      </Button>
    </form>
  );
}
