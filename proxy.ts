import { NextResponse } from "next/server";
import { auth } from "@/auth";

export const proxy = auth((request) => {
  const path = request.nextUrl.pathname;
  if (path === "/login" || path === "/register") {
    if (request.auth?.user) return NextResponse.redirect(new URL("/dashboard", request.url));
    return NextResponse.next();
  }

  if (!request.auth?.user) {
    const login = new URL("/login", request.url);
    login.searchParams.set("callbackUrl", path + request.nextUrl.search);
    return NextResponse.redirect(login);
  }

  if ((path === "/admin" || path.startsWith("/admin/")) && request.auth.user.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/dashboard?denied=1", request.url));
  }
  return NextResponse.next();
});

export const config = {
  matcher: [
    "/login", "/register", "/dashboard/:path*", "/admin/:path*",
    "/guests/:path*", "/budget/:path*", "/checklist/:path*", "/rsvp/:path*",
  ],
};
