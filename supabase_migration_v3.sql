-- ============================================
-- CET4 Learn 数据库迁移 V3
-- 新增 review_queue 表（复习队列）
-- ============================================

CREATE TABLE IF NOT EXISTS review_queue (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  word_id TEXT NOT NULL,
  added_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, word_id)
);

CREATE INDEX IF NOT EXISTS idx_review_queue_user ON review_queue(user_id);

ALTER TABLE review_queue ENABLE ROW LEVEL SECURITY;

CREATE POLICY "rq_read" ON review_queue FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "rq_insert" ON review_queue FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "rq_delete" ON review_queue FOR DELETE USING (auth.uid() = user_id);
