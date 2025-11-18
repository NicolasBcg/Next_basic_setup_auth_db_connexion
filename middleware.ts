// middleware.ts
import { NextResponse } from "next/server";
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

import { db } from "@/lib/db";
import { site_users } from "@/lib/schema";
import { eq } from "drizzle-orm";


const isProtectedRoute = createRouteMatcher(['/user_section(.*)', '/onboarding(.*)'])

export default clerkMiddleware(async (auth, req) => {
  const { userId ,isAuthenticated } = await auth()
  const pathname = new URL(req.url).pathname;
  if (!isAuthenticated && isProtectedRoute(req)) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  else if (!isProtectedRoute(req) && pathname !== "/") {
    return NextResponse.next();
  }
  else if (userId) {
    const [site_user] = await db.select().from(site_users).where(eq(site_users.clerkId, userId));

    if (site_user) {
      if (!pathname.startsWith("/user_section")) {
        return NextResponse.redirect(new URL("/user_section", req.url));
      }
      return NextResponse.next();
    }
    
    
    // Else → onboarding
    if (!site_user) {
      if (!pathname.startsWith("/onboarding")) {
        return NextResponse.redirect(new URL("/onboarding", req.url));
      }
    }
  }
  
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"], // apply to root only for now
};