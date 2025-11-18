-- Table: companies
CREATE TABLE IF NOT EXISTS site_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    clerk_id TEXT NOT NULL,
    features TEXT,
    created_at INTEGER DEFAULT (CURRENT_TIMESTAMP)
);
