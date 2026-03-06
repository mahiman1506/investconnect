import { NextResponse } from "next/server";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Skip middleware for public routes
  const publicRoutes = [
    "/",
    "/login",
    "/signup",
    "/forgotpassword",
    "/verify-email",
    "/maintenance",
  ];
  const isPublicRoute = publicRoutes.some((route) =>
    pathname.startsWith(route),
  );

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Get auth token from cookies (you'll set this after Firebase login)
  const token = request.cookies.get("authToken")?.value;

  // If no token, redirect to login
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Apply middleware to protected routes
export const config = {
  matcher: [
    "/admin/:path*",
    "/Banker/:path*",
    "/BusinessAdvisor/:path*",
    "/Entrepreneur/:path*",
    "/Investor/:path*",
    "/chat/:path*",
  ],
};
