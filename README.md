Next.js Free Stack Starter 🚀

A robust, modern, and 100% free starting point for building web applications. This template integrates authentication, database storage, and modern styling, allowing you to focus on building features rather than configuring infrastructure.

🛠 Tech Stack

Framework: Next.js 15 (App Router)

Language: TypeScript

Authentication: Clerk (Free tier supports 10,000 monthly active users)

Database: Turso (SQLite over HTTP, generous free tier)

ORM: Drizzle ORM (Lightweight and type-safe)

Styling: Tailwind CSS

Icons: Lucide React

✨ Features

Secure Authentication: Pre-configured middleware and user management with Clerk.

Database Ready: Drizzle ORM setup with SQLite schema and Turso connection.

Onboarding Flow: A built-in flow to capture user details after sign-up and store them in your database.

Protected Routes: Middleware configured to redirect unauthenticated users.

Type Safety: Full TypeScript support from the frontend to the database.

🚀 Getting Started

1. Clone & Install

git clone <your-repo-url>
cd <your-project-name>
npm install


2. Environment Variables

Create a .env.local file in the root of your project and add the following keys.

For Clerk (Authentication):
Retrieve these from your Clerk Dashboard.

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up


For Turso (Database):
Retrieve these from your Turso Dashboard or via the CLI.

TURSO_DATABASE_URL=libsql://<your-db-name>-<your-username>.turso.io
TURSO_AUTH_TOKEN=...


3. Database Setup

This project uses Drizzle ORM. You need to push your schema to the Turso database.

# Generate migration files (if configured in package.json scripts) or push directly
npx drizzle-kit push


Note: If you haven't set up a drizzle.config.ts yet, ensure your lib/db.ts and lib/schema.ts are correctly pointed to.

4. Run the Development Server

npm run dev


Open http://localhost:3000 with your browser to see the result.

📂 Project Structure

/app: Contains the application routes.

page.tsx: The landing page.

/onboarding: Form for new users to enter details.

/user_section: Protected dashboard displaying user data.

/api/onboarding: API route handling database insertions.

/lib: Backend utilities.

db.ts: Database connection client.

schema.ts: Drizzle database schema definitions.

middleware.ts: Clerk authentication middleware to protect routes.

🛡️ Authentication Flow

User lands on /.

User signs up via Clerk.

Middleware detects a new user (or logic redirects them) to /onboarding.

User fills out the form -> Data saved to Turso -> Redirect to /user_section.

Subsequent logins redirect straight to /user_section (based on your middleware logic).

🤝 Contributing

Feel free to fork this repository and submit pull requests to improve the starter template.

📄 License

This project is open source and available under the MIT License.
