import { NextRequest, NextResponse } from "next/server";
import { getCookies } from "./services/cookie";

const allowRoute = /^\/auth\/(login|register|verify)?$/;

export default async function middleware(request: NextRequest) {
  const nextUrl = request.nextUrl;
  const refreshToken = await getCookies(["userRefreshToken"]);
  const userRefreshToken = refreshToken[0];

  // Redirect "/" depending on login state
  if (nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL(userRefreshToken ? "/auth/login" : "/dashboard", request.url));
  }

  // Allow public auth routes
  if (allowRoute.test(nextUrl.pathname)) {
    return NextResponse.next();
  }

  // Protect all other routes (requires refreshToken)
  if (!userRefreshToken) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/((?!_next|_vercel|api|.*\\..*).*)"],
};
