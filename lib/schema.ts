import { sqliteTable, integer, text , real} from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const site_users = sqliteTable("site_users", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    clerkId: text("clerk_id").notNull(),
    features: text("features"), 
    createdAt: integer("created_at").default(sql`unixepoch()`),
});

