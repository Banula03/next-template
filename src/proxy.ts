import { NextRequest, NextResponse } from 'next/server';

export async function proxy(request: NextRequest) {
  // Proxy stub logic
  // In a real implementation, this would route to uatissvaint.combank.net
  const url = request.nextUrl.clone();
  if (url.pathname.startsWith('/api/auth')) {
    // Handle auth proxying
    return NextResponse.next();
  }
  return NextResponse.next();
}

export const config = {
  matcher: '/api/auth/:path*',
};
