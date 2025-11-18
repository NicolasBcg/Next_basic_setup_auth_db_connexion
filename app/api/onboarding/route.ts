import { db } from "@/lib/db";
import { site_users } from "@/lib/schema";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

export async function POST(request: Request) {
  try {
    // 1. Verify the user is authenticated via Clerk
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Parse the incoming form data
    const body = await request.json();
    const { name, features } = body;

    if (!name || !features) {
      return NextResponse.json(
        { error: "Missing required fields: name or features" },
        { status: 400 }
      );
    }

    // 3. Insert into the database using your Drizzle schema
    // We don't need to check if they exist first because the middleware handles that logic
    await db.insert(site_users).values({
      name: name,
      features: features,
      clerkId: userId, // Store the Clerk ID to link the record
    });

    return NextResponse.json({ success: true, message: "Onboarding complete" });

  } catch (error) {
    console.error("Onboarding error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}