-- 1. PLAYERS TABLE
CREATE TABLE IF NOT EXISTS players (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    nickname TEXT NOT NULL,
    age INT,
    avatar TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index to quickly load all profiles for a specific anonymous session
CREATE INDEX IF NOT EXISTS idx_players_auth_user_id ON players(auth_user_id);

-- 2. PLAYER PROGRESS TABLE
CREATE TABLE IF NOT EXISTS player_progress (
    player_id UUID PRIMARY KEY REFERENCES players(id) ON DELETE CASCADE,
    unlocked_level INT DEFAULT 1,
    total_score INT DEFAULT 0,
    streak INT DEFAULT 0,
    last_played_date DATE,
    sound_on BOOLEAN DEFAULT TRUE
);

-- 3. LEVEL SCORES TABLE
CREATE TABLE IF NOT EXISTS level_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player_id UUID NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    level_id INT NOT NULL,
    best_score INT NOT NULL,
    completed_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Constraint: Only one best score record per player per level
    UNIQUE(player_id, level_id)
);


-- ROW LEVEL SECURITY (RLS) POLICIES

-- For players table
ALTER TABLE players ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Devices can fully manage their own players" ON players;
CREATE POLICY "Devices can fully manage their own players" 
ON players FOR ALL 
USING (auth.uid() = auth_user_id) 
WITH CHECK (auth.uid() = auth_user_id);


-- For player_progress table
ALTER TABLE player_progress ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Devices can fully manage their players' progress" ON player_progress;
CREATE POLICY "Devices can fully manage their players' progress" 
ON player_progress FOR ALL 
USING (player_id IN (SELECT id FROM players WHERE auth_user_id = auth.uid()))
WITH CHECK (player_id IN (SELECT id FROM players WHERE auth_user_id = auth.uid()));


-- For level_scores table
ALTER TABLE level_scores ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Devices can fully manage their players' scores" ON level_scores;
CREATE POLICY "Devices can fully manage their players' scores" 
ON level_scores FOR ALL 
USING (player_id IN (SELECT id FROM players WHERE auth_user_id = auth.uid()))
WITH CHECK (player_id IN (SELECT id FROM players WHERE auth_user_id = auth.uid()));
