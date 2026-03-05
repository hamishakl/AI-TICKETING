import { clerkMiddleware } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// Runs at the edge — resolves tenant from subdomain
export default clerkMiddleware(async (auth, req) => {
  const hostname = req.headers.get('host') ?? ''
  const slug = hostname
    .replace('.aiticketing.com', '')
    .replace('.localhost:3000', '')

  // Skip tenant resolution for root domain
  if (slug === 'www' || slug === 'aiticketing') {
    return NextResponse.next()
  }

  // TODO Phase 2: look up tenant in Redis, inject headers
  const res = NextResponse.next()
  res.headers.set('x-tenant-slug', slug)
  return res
})

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)' ]
}