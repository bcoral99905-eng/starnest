-- D1 Database Schema for StarNest
-- Run with: wrangler d1 execute starnest-db --local --file=db/schema.sql

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  avatar_url TEXT,
  membership_type TEXT DEFAULT 'free' CHECK(membership_type IN ('free', 'plus', 'pro')),
  privacy_level TEXT DEFAULT 'private' CHECK(privacy_level IN ('private', 'friends', 'public')),
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Daily Entries Table
CREATE TABLE IF NOT EXISTS daily_entries (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  date TEXT NOT NULL,
  photo_urls TEXT NOT NULL DEFAULT '[]',
  music_url TEXT,
  music_title TEXT,
  activities TEXT NOT NULL DEFAULT '',
  mood_tags TEXT NOT NULL DEFAULT '[]',
  diary_text TEXT NOT NULL DEFAULT '',
  location TEXT,
  weather TEXT,
  ai_summary TEXT,
  world_theme TEXT NOT NULL DEFAULT 'calm' CHECK(world_theme IN ('happy', 'sad', 'tired', 'calm', 'excited')),
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Memories Table
CREATE TABLE IF NOT EXISTS memories (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('daily', 'weekly', 'monthly', 'yearly')),
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  photo_urls TEXT NOT NULL DEFAULT '[]',
  music_summary TEXT NOT NULL DEFAULT '',
  mood_summary TEXT NOT NULL DEFAULT '[]',
  ai_letter TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Pet Messages Table
CREATE TABLE IF NOT EXISTS pet_messages (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('user', 'star')),
  content TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Friendships Table
CREATE TABLE IF NOT EXISTS friendships (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  friend_id TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'accepted', 'blocked')),
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (friend_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE(user_id, friend_id)
);

-- Comments Table
CREATE TABLE IF NOT EXISTS comments (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  target_user_id TEXT NOT NULL,
  entry_id TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (target_user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (entry_id) REFERENCES daily_entries(id) ON DELETE CASCADE
);

-- Decorations Table
CREATE TABLE IF NOT EXISTS decorations (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  entry_id TEXT,
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  position_x REAL NOT NULL DEFAULT 0,
  position_y REAL NOT NULL DEFAULT 0,
  config TEXT NOT NULL DEFAULT '{}',
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (entry_id) REFERENCES daily_entries(id) ON DELETE CASCADE
);

-- Subscriptions Table
CREATE TABLE IF NOT EXISTS subscriptions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  plan TEXT NOT NULL CHECK(plan IN ('free', 'plus', 'pro')),
  provider TEXT NOT NULL CHECK(provider IN ('stripe', 'alipay')),
  provider_subscription_id TEXT NOT NULL,
  status TEXT DEFAULT 'active' CHECK(status IN ('active', 'past_due', 'canceled', 'trialing')),
  current_period_end TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_daily_entries_user_date ON daily_entries(user_id, date DESC);
CREATE INDEX IF NOT EXISTS idx_memories_user_type ON memories(user_id, type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pet_messages_user ON pet_messages(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_friendships_user_status ON friendships(user_id, status);
CREATE INDEX IF NOT EXISTS idx_comments_entry ON comments(entry_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_subscriptions_user ON subscriptions(user_id, status);