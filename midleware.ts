import { NextResponse } from 'next/server';
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { users } from '@/lib/schema';
import { eq } from 'drizzle-orm';

// Define which routes are protected
const isProtectedRoute = createRouteMatcher(['/dashboard(.*)', '/onboarding']);

export default clerkMiddleware(async (auth, req) => {
  // Get the current user ID
  const { userId } = auth();

  // If the user isn't logged in and is trying to access a protected route,
  // redirect them to the sign-in page.
  if (!userId && isProtectedRoute(req)) {
    return auth.redirectToSignIn();
  }

  // If the user is logged in
  if (userId) {
    // Check if they exist in our database
    const userResult = await db.select().from(users).where(eq(users.id, userId));
    const userExistsInDb = userResult.length > 0;

    const isOnboardingPage = req.nextUrl.pathname.startsWith('/onboarding');

    if (userExistsInDb) {
      // User is in our DB, they are fully onboarded.
      // If they try to visit onboarding, send them to the dashboard.
      if (isOnboardingPage) {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    } else {
      // User is logged in but NOT in our DB. They must onboard.
      // If they are not on the onboarding page, send them there.
      if (!isOnboardingPage) {
        return NextResponse.redirect(new URL('/onboarding', req.url));
      }
    }
  }

  // Allow the request to proceed
  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
};