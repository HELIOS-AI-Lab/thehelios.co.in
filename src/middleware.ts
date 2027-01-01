import { NextResponse, type NextRequest } from 'next/server';

/** www.<domain> and the old thehelios.co.in -> heliosailabs.com (301), keeping path and query. */
export function middleware(req: NextRequest) {
  const host = req.headers.get('host') ?? '';
  const target = host.replace(/^www\./, '').replace(/^thehelios\.co\.in$/, 'heliosailabs.com');
  if (target === host) return NextResponse.next();
  const url = new URL(req.nextUrl.pathname + req.nextUrl.search, `https://${target}`);
  return NextResponse.redirect(url, 301);
}

export const config = { matcher: '/:path*' };
