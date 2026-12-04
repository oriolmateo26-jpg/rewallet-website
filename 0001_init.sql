
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, article_id TEXT NOT NULL, name TEXT NOT NULL, body TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', created_at TEXT NOT NULL DEFAULT (datetime('now')), ip_hash TEXT);
CREATE INDEX IF NOT EXISTS comments_article_status ON comments(article_id,status,created_at);
CREATE TABLE IF NOT EXISTS enquiries (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, company TEXT NOT NULL, service TEXT, message TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')));
