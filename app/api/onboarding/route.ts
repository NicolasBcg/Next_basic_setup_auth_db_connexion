import { NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { users } from '@/lib/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: Request) {
  try {
    // 1. Get the authenticated user
    const { userId } = auth();
    const user = await currentUser();

    if (!userId || !user || !user.emailAddresses[0]?.emailAddress) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
    }

    // 2. Check if user already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.id, userId));
    
    if (existingUser.length > 0) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 },
      );
    }

    // 3. Get data from the request body
    const { name } = await req.json();
    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    // 4. Insert the new user into the database
    await db.insert(users).values({
      id: userId,
      email: user.emailAddresses[0].emailAddress,
      name: name,
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error: any) {
    console.error('Error in /api/onboarding:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 },
    );
  }
}