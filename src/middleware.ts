import { NextResponse, type NextRequest } from 'next/server';

/** www.thehelios.co.in -> thehelios.co.in (301), keeping path and query. */
export function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? '';
  if (!host.startsWith('www.')) return NextResponse.next();
  const url = new URL(req.nextUrl.pathname + req.nextUrl.search, `https://${host.slice(4)}`);
  return NextResponse.redirect(url, 301);
}

export const config = { matcher: '/:path*' };
