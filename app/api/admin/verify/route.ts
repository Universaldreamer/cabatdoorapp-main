// app/api/admin/verify/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/authMiddleware';

export async function GET(req: NextRequest) {
  const authResult = await requireAdmin(req);

  // If requireAdmin returns a NextResponse (error), return it
  if (authResult instanceof NextResponse) {
    return authResult;
  }

  // If we get here, user is authenticated and is an admin
  return NextResponse.json({
    success: true,
    data: {
      user: authResult
    },
    message: 'Admin verified'
  });
}