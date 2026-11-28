-- AETHERIA GRAND RELIQUARY & CANON ARTIFACT-CHAPTER SYNCHRONIZATION MIGRATION

ALTER TABLE chapters
  ADD COLUMN IF NOT EXISTS artifact_ids JSONB NOT NULL DEFAULT '[]'::jsonb;

CREATE TABLE IF NOT EXISTS artifacts (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  alternate_name TEXT,
  tier_id TEXT NOT NULL,
  tier_number INTEGER NOT NULL CHECK (tier_number >= 1 AND tier_number <= 8),
  classification TEXT NOT NULL,
  power_level INTEGER NOT NULL CHECK (power_level >= 0 AND power_level <= 1000),
  type_category TEXT NOT NULL,
  categories JSONB NOT NULL DEFAULT '[]'::jsonb,
  rune_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  associated_kingdom_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  associated_continent_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  original_owner_id TEXT,
  current_owner_id TEXT,
  creation_era_id TEXT NOT NULL,
  condition_status TEXT NOT NULL,
  first_appearance_chapter_id INTEGER,
  chapter_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_artifacts_tier ON artifacts (tier_id, power_level DESC);
CREATE INDEX IF NOT EXISTS idx_artifacts_owner ON artifacts (current_owner_id);
CREATE INDEX IF NOT EXISTS idx_artifacts_era ON artifacts (creation_era_id);

CREATE TABLE IF NOT EXISTS chapter_artifacts (
  chapter_id INTEGER NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  artifact_id TEXT NOT NULL REFERENCES artifacts(id) ON DELETE CASCADE,
  appearance_type TEXT NOT NULL DEFAULT 'Featured',
  summary TEXT,
  PRIMARY KEY (chapter_id, artifact_id)
);

CREATE INDEX IF NOT EXISTS idx_chapter_artifacts_artifact ON chapter_artifacts (artifact_id);
