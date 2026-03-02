-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Characters table
CREATE TABLE IF NOT EXISTS characters (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Basic info
  name TEXT NOT NULL DEFAULT '',
  player_name TEXT NOT NULL DEFAULT '',
  age INTEGER DEFAULT 20,
  sex TEXT DEFAULT '',
  occupation TEXT DEFAULT '',
  hometown TEXT DEFAULT '',
  school TEXT DEFAULT '',

  -- Characteristics (能力値) stored as integers (dice values)
  str INTEGER DEFAULT 10 CHECK (str >= 1 AND str <= 30),
  con INTEGER DEFAULT 10 CHECK (con >= 1 AND con <= 30),
  siz INTEGER DEFAULT 13 CHECK (siz >= 1 AND siz <= 30),
  int_val INTEGER DEFAULT 13 CHECK (int_val >= 1 AND int_val <= 30),
  pow INTEGER DEFAULT 10 CHECK (pow >= 1 AND pow <= 30),
  dex INTEGER DEFAULT 10 CHECK (dex >= 1 AND dex <= 30),
  app INTEGER DEFAULT 10 CHECK (app >= 1 AND app <= 30),
  edu INTEGER DEFAULT 14 CHECK (edu >= 1 AND edu <= 30),
  luk INTEGER DEFAULT 10 CHECK (luk >= 1 AND luk <= 30),

  -- Derived stats (current values)
  current_hp INTEGER DEFAULT 11,
  current_mp INTEGER DEFAULT 10,
  current_san INTEGER DEFAULT 50,

  -- Skills stored as JSONB array
  -- Each skill: { name: string, base: number, occupation: number, hobby: number, growth: number, other: number, checked: boolean }
  skills JSONB DEFAULT '[]'::jsonb,

  -- Weapons
  -- Each weapon: { name: string, skill_name: string, damage: string, range: string, attacks: number, ammo: string, malfunction: string }
  weapons JSONB DEFAULT '[]'::jsonb,

  -- Backstory (個人情報)
  backstory_description TEXT DEFAULT '',  -- 描写
  backstory_ideology TEXT DEFAULT '',     -- 思想・信念
  backstory_significant_people TEXT DEFAULT '',  -- 重要な人々
  backstory_meaningful_locations TEXT DEFAULT '', -- 意味のある場所
  backstory_treasured_possessions TEXT DEFAULT '', -- 宝物
  backstory_traits TEXT DEFAULT '',       -- 特徴
  backstory_injuries TEXT DEFAULT '',     -- 傷・傷跡・病気
  backstory_phobias TEXT DEFAULT '',      -- 恐怖症・マニア
  backstory_arcane_tomes TEXT DEFAULT '', -- 秘伝・魔導書
  backstory_encounters TEXT DEFAULT '',   -- 遭遇した存在

  -- Equipment and notes
  possessions TEXT DEFAULT '',  -- 所持品・装備
  notes TEXT DEFAULT '',        -- メモ

  -- Portrait image
  image_url TEXT DEFAULT NULL,

  -- Metadata
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_characters_user_id ON characters(user_id);
CREATE INDEX idx_characters_created_at ON characters(created_at DESC);

-- Enable Row Level Security
ALTER TABLE characters ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Users can view their own characters
CREATE POLICY "Users can view own characters"
  ON characters FOR SELECT
  USING (auth.uid() = user_id OR is_public = true);

-- Users can create their own characters
CREATE POLICY "Users can create own characters"
  ON characters FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own characters
CREATE POLICY "Users can update own characters"
  ON characters FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can delete their own characters
CREATE POLICY "Users can delete own characters"
  ON characters FOR DELETE
  USING (auth.uid() = user_id);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_characters_updated_at
  BEFORE UPDATE ON characters
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Storage bucket for character portraits
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'character-images',
  'character-images',
  true,
  5242880, -- 5MB limit
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Storage policies
CREATE POLICY "Anyone can view character images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'character-images');

CREATE POLICY "Authenticated users can upload character images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'character-images'
    AND auth.role() = 'authenticated'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can update own character images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'character-images'
    AND auth.role() = 'authenticated'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Users can delete own character images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'character-images'
    AND auth.role() = 'authenticated'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
