import Link from "next/link";
import InviteMemberForm from "@/components/admin/members/InviteMemberForm";
import { requireAdmin } from "@/lib/supabase/require-admin";

export default async function NewMemberPage() {
  await requireAdmin();

  return (
    <main className="flex flex-1 flex-col bg-[#F8F8F6] px-6 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-2xl">
        <Link
          href="/admin/members"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#666666] transition-colors duration-300 hover:text-[#C8A928]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Members
        </Link>

        <div className="mt-6">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C8A928]">
            Admin
          </span>
          <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
            Add Member
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#666666]">
            Send a member an invitation to create their account. They will set their own password.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-[#E8E8E8] bg-white p-8 shadow-sm sm:p-10">
          <InviteMemberForm />
        </div>
      </div>
    </main>
  );
}
