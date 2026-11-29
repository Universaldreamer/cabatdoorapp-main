// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const acceptHeader = request.headers.get('accept');

  // 0. Agent-Ready Markdown Negotiation (RFC 8288 adjacent)
  // Goal: Return HTML responses as markdown when agents request it (text/markdown)
  if (acceptHeader?.includes('text/markdown')) {
    if (path === '/' || path === '/about' || path === '/contact') {
      const response = NextResponse.rewrite(new URL('/llms.txt', request.url));
      response.headers.set('Content-Type', 'text/markdown; charset=utf-8');
      response.headers.set('x-markdown-tokens', 'true');
      return response;
    }
  }

  // Define protected routes
  const isAdminRoute = path.startsWith('/admin');
  const isDashboardRoute = path.startsWith('/dashboard');
  const isAuthRoute = path.startsWith('/auth');

  // Get NextAuth session token
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET
  });

  // 1. If hitting /auth while logged in, redirect based on role
  if (isAuthRoute && token) {
    if (token.role === 'admin') {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 2. If accessing any protected route without token, redirect to auth
  if ((isAdminRoute || isDashboardRoute) && !token) {
    return NextResponse.redirect(new URL('/auth', request.url));
  }

  // 3. Admin Route Protection: Redirect non-admins to dashboard
  if (isAdminRoute && token?.role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 4. User Dashboard Protection: Redirect admins to the admin panel
  if (isDashboardRoute && token?.role === 'admin') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  return NextResponse.next();
}

// Configure which routes use this middleware
export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*', '/auth', '/', '/about', '/contact'],
};