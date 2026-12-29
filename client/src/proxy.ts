import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { AUTH_ROUTES } from "@/constants/auth";
import { USER_ROUTES } from "@/constants/user";

const PUBLIC_AUTH_ROUTES = [
  AUTH_ROUTES.SIGN_IN,
  AUTH_ROUTES.SIGN_UP,
  AUTH_ROUTES.ERROR,
  AUTH_ROUTES.FORGOT_PASSWORD,
  AUTH_ROUTES.RESET_PASSWORD.ROOT,
];

export default async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const isAuthRoute = PUBLIC_AUTH_ROUTES.some((route) =>
    pathname.startsWith(route)
  );
  const isHomeRoute = pathname === "/";

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });
  const isAuthenticated = !!token;

  if (!isAuthenticated) {
    if (isAuthRoute) {
      return NextResponse.next();
    }

    const signInUrl = new URL(AUTH_ROUTES.SIGN_IN, request.url);
    if (!isHomeRoute) {
      signInUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    }
    return NextResponse.redirect(signInUrl);
  }

  if (isAuthRoute || isHomeRoute) {
    return NextResponse.redirect(new URL(USER_ROUTES.DASHBOARD, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|gif|webp|ico)$).*)",
  ],
};
