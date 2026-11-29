import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

const INVALID_INVITE_PATH = "/login?error=invalid_invite";

/**
 * Confirms only Supabase invitation tokens.
 *
 * The destination is intentionally fixed. This route never trusts a `next`
 * or `redirect_to` parameter, so invitation links cannot turn it into an
 * open redirect. Password-recovery codes continue to use /auth/callback.
 */
export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");

  if (!tokenHash || type !== "invite") {
    return NextResponse.redirect(new URL(INVALID_INVITE_PATH, request.url));
  }

  const supabase = await createClient();

  try {
    const { error } = await supabase.auth.verifyOtp({
      token_hash: tokenHash,
      type: "invite",
    });

    if (error) {
      return NextResponse.redirect(new URL(INVALID_INVITE_PATH, request.url));
    }
  } catch {
    return NextResponse.redirect(new URL(INVALID_INVITE_PATH, request.url));
  }

  return NextResponse.redirect(new URL("/complete-profile", request.url));
}
