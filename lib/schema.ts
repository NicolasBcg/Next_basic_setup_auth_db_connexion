import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';

// This is the simple "User" table you requested.
// We use the Clerk user ID as the primary key.
export const users = sqliteTable('users', {
  id: text('id').primaryKey(), // Clerk User ID
  email: text('email').notNull().unique(),
  name: text('name'),
  createdAt: integer('created_at').default(sql`unixepoch()`),
});

// You can add more tables here as your app grows