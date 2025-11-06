import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export default async function middleware(req) {
  // ✅ Defensive check
  const pathname = req?.nextUrl?.pathname || "";
  const origin = req?.nextUrl?.origin || "";

  // Get user token from NextAuth
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  // Helper function to redirect
  const redirectTo = (path) => NextResponse.redirect(new URL(path, origin));

  // 1️⃣ Not logged in → redirect to login
  if (!token && pathname.startsWith("/dashboard")) {
    return redirectTo("/auth/login");
  }

  // 2️⃣ Blocked user → redirect to blocked page
  if (token?.blocked) {
    return redirectTo("/auth/blocked");
  }

  // 3️⃣ Role-based protection
  if (pathname.startsWith("/dashboard/admin") && token?.role !== "admin") {
    return redirectTo("/auth/login");
  }

  if (pathname.startsWith("/dashboard/user") && token?.role !== "user") {
    return redirectTo("/auth/login");
  }

  // ✅ Continue if no restrictions matched
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
