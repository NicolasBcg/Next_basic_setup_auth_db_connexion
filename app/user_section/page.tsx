import React from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { SignOutButton } from '@clerk/nextjs';
import { db } from '@/lib/db';
import { site_users } from '@/lib/schema';
import { eq } from 'drizzle-orm';
import { Server, LogOut } from 'lucide-react';

export default async function UserSectionPage() {
  // 1. Get Current User ID
  const { userId } = await auth();

  if (!userId) {
    redirect('/');
  }

  // 2. Fetch User Data from DB
  const [userData] = await db
    .select()
    .from(site_users)
    .where(eq(site_users.clerkId, userId));

  // 3. Safety Fallback: If no DB record exists, send them back to onboarding
  if (!userData) {
    redirect('/onboarding');
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border-t-4 border-green-500">
        <div className="mb-6 text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <Server className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">You are connected</h1>
          <p className="text-gray-500 mt-1">Data retrieved securely from database</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-3 border border-gray-100">
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">User Name</span>
            <p className="text-gray-900 font-medium">{userData.name}</p>
          </div>
          
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Enabled Features</span>
            <p className="text-gray-900 font-medium whitespace-pre-wrap">{userData.features}</p>
          </div>

          <div className="pt-2 border-t border-gray-200">
            <span className="text-xs text-gray-400">Internal ID: {userData.id}</span>
            <br />
            <span className="text-xs text-gray-400">Clerk ID: {userData.clerkId}</span>
          </div>
        </div>

        <div className="mt-6">
          <SignOutButton>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </SignOutButton>
        </div>
      </div>
    </div>
  );
}