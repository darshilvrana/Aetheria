-- AETHERIA FULL-STACK INITIAL MIGRATION (POSTGRESQL)

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'reader' CHECK (role IN ('reader', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS arcs (
  id TEXT PRIMARY KEY,
  arc_number INTEGER NOT NULL UNIQUE,
  title TEXT NOT NULL,
  chapter_start INTEGER NOT NULL,
  chapter_end INTEGER NOT NULL,
  planned_count INTEGER NOT NULL,
  level_range TEXT NOT NULL,
  power_tier TEXT NOT NULL,
  primary_continents JSONB NOT NULL DEFAULT '[]'::jsonb,
  primary_kingdoms JSONB NOT NULL DEFAULT '[]'::jsonb,
  core_theme TEXT NOT NULL,
  narrative_span JSONB NOT NULL DEFAULT '{}'::jsonb,
  world_consequences TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS chapters (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  arc_id TEXT NOT NULL REFERENCES arcs(id) ON DELETE CASCADE,
  arc_title TEXT NOT NULL,
  chapter_label TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  year TEXT NOT NULL,
  era_id TEXT NOT NULL,
  protagonist_level INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'drafted' CHECK (status IN ('planned', 'drafted', 'reviewed', 'published')),
  canon_status TEXT NOT NULL,
  release_date TEXT NOT NULL,
  word_count INTEGER NOT NULL,
  read_time TEXT NOT NULL,
  summary TEXT NOT NULL,
  content JSONB NOT NULL DEFAULT '[]'::jsonb,
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  continent_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  kingdom_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  character_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  rune_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  war_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  frontline_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  artifact_names JSONB NOT NULL DEFAULT '[]'::jsonb,
  preceding_event_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chapters_arc_status ON chapters (arc_id, status);

CREATE TABLE IF NOT EXISTS novel_meta (
  key TEXT PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reading_progress (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  chapter_id INTEGER NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  percent INTEGER NOT NULL DEFAULT 0 CHECK (percent >= 0 AND percent <= 100),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, chapter_id)
);

CREATE TABLE IF NOT EXISTS bookmarks (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  chapter_id INTEGER NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  scroll_y INTEGER NOT NULL DEFAULT 0,
  percent INTEGER NOT NULL DEFAULT 0 CHECK (percent >= 0 AND percent <= 100),
  section_title TEXT,
  saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, chapter_id)
);

CREATE TABLE IF NOT EXISTS player_progression (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  current_rank_index INTEGER NOT NULL DEFAULT 0 CHECK (current_rank_index >= 0 AND current_rank_index <= 15),
  current_xp BIGINT NOT NULL DEFAULT 0 CHECK (current_xp >= 0),
  battles_won INTEGER NOT NULL DEFAULT 0 CHECK (battles_won >= 0),
  territories_claimed INTEGER NOT NULL DEFAULT 0 CHECK (territories_claimed >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_player_progression_xp ON player_progression (current_xp DESC);

CREATE TABLE IF NOT EXISTS chapter_comments (
  id SERIAL PRIMARY KEY,
  chapter_id INTEGER NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_chapter_comments_chapter ON chapter_comments (chapter_id, created_at DESC);
