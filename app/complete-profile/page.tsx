import { redirect } from "next/navigation";
import Image from "next/image";
import CompleteProfileForm from "@/components/profile/CompleteProfileForm";
import LogoutButton from "@/components/LogoutButton";
import { getCurrentUser } from "@/lib/supabase/current-user";
import { getSiteSettings } from "@/lib/supabase/settings";
import { DEFAULT_SITE_SETTINGS } from "@/types/settings";

export default async function CompleteProfilePage() {
  const [{ user, profile }, settings] = await Promise.all([
    getCurrentUser(),
    getSiteSettings().catch(() => DEFAULT_SITE_SETTINGS),
  ]);

  if (!user) {
    redirect("/login");
  }

  if (profile?.full_name?.trim()) {
    redirect("/dashboard");
  }

  const logoUrl = settings.logo_url || "/images/percussion-club-logo.jpg";

  return (
    <main className="flex flex-1 flex-col">
      <section className="flex flex-1 items-center justify-center bg-[#F8F8F6] px-6 py-16 sm:py-24">
        <div className="w-full max-w-lg rounded-2xl border border-[#E8E8E8] bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-col items-center text-center">
            <Image
              src={logoUrl}
              alt={`${settings.club_name} logo`}
              width={80}
              height={80}
              priority
              className="h-16 w-16 object-contain"
            />
            <h1 className="mt-6 font-serif text-3xl font-semibold tracking-tight text-[#111111]">
              Complete Your Profile
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#666666]">
              Set up your member details and choose a password to finish joining the club portal.
            </p>
          </div>

          <div className="mt-8">
            {profile ? (
              <CompleteProfileForm email={user.email ?? ""} />
            ) : (
              <div className="rounded-sm border border-red-200 bg-red-50 px-5 py-5 text-center">
                <p role="alert" className="text-sm leading-relaxed text-red-600">
                  Your member profile could not be found. Please contact an administrator before
                  continuing.
                </p>
                <div className="mt-5 flex justify-center">
                  <LogoutButton />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
