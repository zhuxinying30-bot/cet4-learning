-- 1. 用户学习进度表
CREATE TABLE IF NOT EXISTS user_progress (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  known_words INTEGER[] DEFAULT '{}',
  unknown_words INTEGER[] DEFAULT '{}',
  today_count INTEGER DEFAULT 0,
  last_study_date TEXT DEFAULT '',
  streak INTEGER DEFAULT 0,
  daily_goal INTEGER DEFAULT 50,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 错词本表
CREATE TABLE IF NOT EXISTS wrong_words (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  word_id INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, word_id)
);

-- 索引
CREATE INDEX IF NOT EXISTS idx_wrong_words_user ON wrong_words(user_id);

-- RLS: 用户只能读写自己的数据
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE wrong_words ENABLE ROW LEVEL SECURITY;

-- user_progress 策略
CREATE POLICY "Users read own progress" ON user_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users upsert own progress" ON user_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own progress" ON user_progress
  FOR UPDATE USING (auth.uid() = user_id);

-- wrong_words 策略
CREATE POLICY "Users read own wrong words" ON wrong_words
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users insert own wrong words" ON wrong_words
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own wrong words" ON wrong_words
  FOR DELETE USING (auth.uid() = user_id);
