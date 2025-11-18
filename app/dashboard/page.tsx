import { currentUser } from '@clerk/nextjs/server';

export default async function DashboardPage() {
  // Get the user from Clerk's server-side helpers
  const user = await currentUser();

  // You can also fetch user data from your own DB here if needed
  // const dbUser = await db.select().from(users).where(eq(users.id, user.id));

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">
        Welcome to your Dashboard{user?.firstName ? `, ${user.firstName}` : ''}!
      </h1>
      <p>This is your private, protected page.</p>
      <pre className="mt-4 p-4 bg-gray-100 rounded-md text-sm overflow-x-auto">
        {JSON.stringify(user, null, 2)}
      </pre>
    </div>
  );
}