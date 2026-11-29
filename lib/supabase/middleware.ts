import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/profile",
  "/complete-profile",
  "/instruments",
  "/admin",
  "/my-requests",
  "/my-borrowings",
  "/announcements",
];
// /reset-password is intentionally NOT protected here — it needs its own
// server-side session check (see app/reset-password/page.tsx) so a
// missing/expired recovery link can redirect to a friendly
// /forgot-password?error=invalid_link message instead of the generic
// /login bounce this list would otherwise produce.
const AUTH_ONLY_PREFIXES = ["/login", "/forgot-password"];

// Paths that are never subject to maintenance mode or the public
// gallery/events feature toggles, regardless of their state:
//   - /login           so an admin can always sign in during maintenance
//   - /maintenance     the maintenance page itself — redirecting it would loop
//   - /admin           so a signed-in admin can always reach the admin portal
//                      (guests are still bounced to /login by the existing
//                      PROTECTED_PREFIXES check below, same as always)
//   - /auth            the Supabase auth callback route — a callback must
//                      never be gated
//   - /reset-password  otherwise a member mid password-reset (forgot-password
//                      -> email -> /auth/callback -> /reset-password) would
//                      get bounced to /maintenance instead of being able to
//                      finish setting their new password. This does NOT
//                      exempt normal member pages — only the reset step
//                      itself, which already has its own server-side
//                      session gate (see app/reset-password/page.tsx).
//   - /complete-profile invited members must be able to finish onboarding
//                      during maintenance. It remains authentication-gated
//                      through PROTECTED_PREFIXES and its own page check.
// Static assets (_next/*, favicon, images) are already excluded entirely by
// this middleware's `config.matcher` in middleware.ts, so they never reach
// this function at all.
const GATING_EXEMPT_PREFIXES = [
  "/login",
  "/maintenance",
  "/admin",
  "/auth",
  "/reset-password",
  "/complete-profile",
];

interface ToggleSettings {
  maintenance_mode: boolean;
  allow_public_gallery: boolean;
  allow_public_events: boolean;
}

// Fails open (site fully accessible) if the settings row can't be read —
// e.g. the Module 8 migration hasn't been run yet. A missing/unreadable
// settings row should never be able to lock every visitor out.
const PERMISSIVE_DEFAULTS: ToggleSettings = {
  maintenance_mode: false,
  allow_public_gallery: true,
  allow_public_events: true,
};

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: getUser() revalidates the token with Supabase on every call.
  // Never substitute getSession() here — it trusts the (possibly stale)
  // cookie without verifying it.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const isProtectedRoute = PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );
  const isAuthOnlyRoute = AUTH_ONLY_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );
  const isCompleteProfileRoute =
    pathname === "/complete-profile" || pathname.startsWith("/complete-profile/");
  const isGatingExempt = GATING_EXEMPT_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  // Memoized so admin gating and invited-member onboarding share at most
  // one profile lookup per request.
  let profileChecked = false;
  let profileCache: { role: string; full_name: string | null } | null = null;
  async function currentUserProfile() {
    if (profileChecked) return profileCache;
    profileChecked = true;
    if (!user) return null;

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, full_name")
      .eq("id", user.id)
      .maybeSingle();

    profileCache = profile;
    return profileCache;
  }

  async function currentUserIsAdmin(): Promise<boolean> {
    const profile = await currentUserProfile();
    return profile?.role === "admin";
  }

  // A Supabase-invited account starts with an empty full_name because the
  // existing auth.users trigger creates its member profile immediately.
  // Keep only those incomplete invited accounts out of normal protected
  // pages; existing members/admins are unaffected. This runs before
  // maintenance gating so onboarding remains possible during maintenance.
  if (user?.invited_at && isProtectedRoute && !isCompleteProfileRoute) {
    const profile = await currentUserProfile();
    if (!profile?.full_name?.trim()) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/complete-profile";
      redirectUrl.search = "";
      return NextResponse.redirect(redirectUrl);
    }
  }

  if (!isGatingExempt) {
    const { data: settingsRow } = await supabase
      .from("site_settings")
      .select("maintenance_mode, allow_public_gallery, allow_public_events")
      .eq("id", 1)
      .maybeSingle();

    const settings: ToggleSettings = settingsRow ?? PERMISSIVE_DEFAULTS;

    if (settings.maintenance_mode) {
      const isAdmin = await currentUserIsAdmin();
      if (!isAdmin) {
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = "/maintenance";
        redirectUrl.search = "";
        return NextResponse.redirect(redirectUrl);
      }
      // Admin during maintenance: falls through with full, unrestricted
      // access — including the feature toggles below.
    } else {
      const isGalleryRoute = pathname === "/gallery" || pathname.startsWith("/gallery/");
      const isEventsRoute = pathname === "/events" || pathname.startsWith("/events/");

      const blockedByToggle =
        (isGalleryRoute && !settings.allow_public_gallery) ||
        (isEventsRoute && !settings.allow_public_events);

      if (blockedByToggle && !(await currentUserIsAdmin())) {
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = "/";
        redirectUrl.search = "";
        return NextResponse.redirect(redirectUrl);
      }
    }
  }

  if (!user && isProtectedRoute) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    return NextResponse.redirect(redirectUrl);
  }

  if (user && isAuthOnlyRoute) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/dashboard";
    return NextResponse.redirect(redirectUrl);
  }

  return supabaseResponse;
}
