// middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

const isProtectedRoute = createRouteMatcher(['/dashboard(.*)']);

export default clerkMiddleware(async (auth, req) => {
   const authObj = await auth();
   
  if (isProtectedRoute(req)) {
   
    if (!authObj.userId) {
      return NextResponse.redirect(new URL('/login',req.url))
      }
  }
  if(req.nextUrl.pathname.startsWith('/login')){
      if(authObj.userId){
        return NextResponse.redirect(new URL('/dashboard',req.url))
      }
    }
    if(req.nextUrl.pathname.startsWith('/api')){
     return NextResponse.next();
    }
  return NextResponse.next();
});

export const config = {
  matcher: [
    '/((?!_next|.*\\..*|login|sign-in|sign-up|sso-callback|oauth-callback|callback).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
    "/callback", 
  ],
};
