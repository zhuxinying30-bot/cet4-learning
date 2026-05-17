-- ============================================
-- CET4 Learn 数据库迁移 V2
-- ============================================

-- 1. 用户扩展信息
CREATE TABLE IF NOT EXISTS profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT,
  avatar_url TEXT,
  goal_daily INT DEFAULT 50,
  goal_total INT DEFAULT 4500,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 答题记录（词汇/拼写/听力统一）
CREATE TABLE IF NOT EXISTS exercise_records (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  section TEXT NOT NULL CHECK (section IN ('vocabulary', 'spelling', 'listening')),
  question_id TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_exercise_user ON exercise_records(user_id);
CREATE INDEX IF NOT EXISTS idx_exercise_date ON exercise_records(created_at);

-- 3. 词汇进度
CREATE TABLE IF NOT EXISTS vocabulary_progress (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  word_id INTEGER NOT NULL,
  is_mastered BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, word_id)
);

-- 4. 听力练习记录（每次完整的听力 session）
CREATE TABLE IF NOT EXISTS listening_sessions (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  total_questions INT DEFAULT 0,
  correct_count INT DEFAULT 0,
  duration_sec INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. 错词本（跨模块）
CREATE TABLE IF NOT EXISTS wrong_words (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, word_id)
);

-- ============================================
-- RLS 策略
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocabulary_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE listening_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE wrong_words ENABLE ROW LEVEL SECURITY;

-- profiles
CREATE POLICY "p_read" ON profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "p_insert" ON profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "p_update" ON profiles FOR UPDATE USING (auth.uid() = user_id);

-- exercise_records
CREATE POLICY "er_read" ON exercise_records FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "er_insert" ON exercise_records FOR INSERT WITH CHECK (auth.uid() = user_id);

-- vocabulary_progress
CREATE POLICY "vp_read" ON vocabulary_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "vp_insert" ON vocabulary_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "vp_update" ON vocabulary_progress FOR UPDATE USING (auth.uid() = user_id);

-- listening_sessions
CREATE POLICY "ls_read" ON listening_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "ls_insert" ON listening_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);

-- wrong_words
CREATE POLICY "ww_read" ON wrong_words FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "ww_insert" ON wrong_words FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "ww_delete" ON wrong_words FOR DELETE USING (auth.uid() = user_id);
