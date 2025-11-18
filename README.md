# Next.js, Clerk, TursoDB & Drizzle Starter Template

This is a basic template for a Next.js application using Clerk for authentication, TursoDB for the database, and Drizzle as the ORM.

It's configured with a specific authentication flow:
1.  **Public:** Users land on the root page (`/`).
2.  **Sign Up:** After signing up with Clerk, the middleware detects they don't have a user record in the DB.
3.  **Onboarding:** Users are redirected to (`/onboarding`) to complete their profile (e.g., add a name).
4.  **Dashboard:** Once onboarded, users are redirected to their private (`/dashboard`) page.
5.  **Sign In:** Existing, onboarded users are sent directly to (`/dashboard`).

## Setup Instructions

### Step 1: Set Up Clerk
1.  Go to the [Clerk Dashboard](https://dashboard.clerk.com/) and create a new application.
2.  Select "Next.js" as the framework.
3.  Copy your **Publishable key** and **Secret key**.

### Step 2: Set Up TursoDB
1.  Install the Turso CLI: `curl -sSfL https://get.tur.so/install.sh | bash`
2.  Sign up or log in: `turso auth login`
3.  Create a new database: `turso db create your-db-name`
4.  Get the database URL: `turso db show your-db-name` (Copy the "url" value).
5.  Get an auth token for the database: `turso db tokens create your-db-name` (Copy the token).


### Step 3: Project Configuration
1.  Clone this repository.
2.  Install the dependencies:
    ```bash
    npm install
    ```
3.  Create an environment file by copying the example:
4.  Edit `.env.local` and add all your keys from Clerk and Turso.

# Clerk Authentication
# Get these from your Clerk dashboard
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
CLERK_SECRET_KEY=sk_...

# TursoDB (via LibSQL)
# Get these from the Turso CLI
TURSO_DATABASE_URL=libsql://your-db-name-your-org.turso.io
TURSO_AUTH_TOKEN=your-long-auth-token


### Step 4: Database Schema
1.  This project uses DrizzleORM. The schema is defined in `lib/schema.ts`.
2.  Push the schema to your TursoDB database by running:
    ```bash
    npm run db:push
    ```
3.  (Optional) You can browse your database using Drizzle Studio:
    ```bash
    npm run db:studio
    ```

### Step 5: Run the Project
1.  Start the development server:
    ```bash
    npm run dev
    ```
2.  Open [http://localhost:3000](http://localhost:3000) and sign up to test the onboarding flow.
