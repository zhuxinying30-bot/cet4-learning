import { supabase } from "./supabase";

// ── 记录答题 ──
export async function recordExercise(userId, section, questionId, isCorrect) {
  if (!userId) return;
  await supabase.from("exercise_records").insert({
    user_id: userId,
    section,
    question_id: String(questionId),
    is_correct: isCorrect,
  });
}

// ── 记录词汇进度 ──
export async function recordVocabProgress(userId, wordId, isMastered) {
  if (!userId) return;
  await supabase.from("vocabulary_progress").upsert({
    user_id: userId,
    word_id: wordId,
    is_mastered: isMastered,
    created_at: new Date().toISOString(),
  }, { onConflict: "user_id,word_id" });
}

// ── 记录听力 session ──
export async function recordListeningSession(userId, total, correct, duration) {
  if (!userId) return;
  await supabase.from("listening_sessions").insert({
    user_id: userId,
    total_questions: total,
    correct_count: correct,
    duration_sec: duration,
  });
}

// ── 错题查询 ──
export async function getWrongQuestions(userId, section) {
  if (!userId) return [];
  const { data, error } = await supabase
    .from("exercise_records")
    .select("question_id, created_at")
    .eq("user_id", userId)
    .eq("section", section)
    .eq("is_correct", false)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) return [];
  const seen = new Set();
  return (data || [])
    .filter((r) => {
      if (seen.has(r.question_id)) return false;
      seen.add(r.question_id);
      return true;
    })
    .slice(0, 30);
}

// ── 数据聚合查询 ──
export async function getProfileStats(userId) {
  if (!userId) return null;

  const today = new Date().toISOString().split("T")[0];
  const sevenDaysAgo = new Date(Date.now() - 7 * 86400000).toISOString();

  // 1. 各模块正确率
  const { data: records } = await supabase
    .from("exercise_records")
    .select("section,is_correct")
    .eq("user_id", userId);

  const sectionStats = {};
  let totalCorrect = 0, totalQuestions = 0;
  (records || []).forEach((r) => {
    if (!sectionStats[r.section]) sectionStats[r.section] = { correct: 0, total: 0 };
    sectionStats[r.section].total++;
    if (r.is_correct) sectionStats[r.section].correct++;
    totalQuestions++;
    if (r.is_correct) totalCorrect++;
  });

  // 2. 近7天趋势（按天 + 模块聚合）
  const { data: recent } = await supabase
    .from("exercise_records")
    .select("section,is_correct,created_at")
    .eq("user_id", userId)
    .gte("created_at", sevenDaysAgo)
    .order("created_at");

  const dailyMap = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000).toISOString().split("T")[0];
    dailyMap[d] = { date: d.slice(5), vocabulary: null, spelling: null, listening: null };
  }
  const dailySection = {};
  (recent || []).forEach((r) => {
    const d = r.created_at.split("T")[0];
    if (!dailySection[d]) dailySection[d] = {};
    if (!dailySection[d][r.section]) dailySection[d][r.section] = { correct: 0, total: 0 };
    dailySection[d][r.section].total++;
    if (r.is_correct) dailySection[d][r.section].correct++;
  });
  Object.entries(dailySection).forEach(([date, sections]) => {
    if (dailyMap[date]) {
      Object.entries(sections).forEach(([sec, s]) => {
        dailyMap[date][sec] = Math.round((s.correct / s.total) * 100);
      });
    }
  });

  // 3. 累计词汇
  const { count: vocabCount } = await supabase
    .from("vocabulary_progress")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("is_mastered", true);

  // 4. 打卡天数
  const { data: allRecords } = await supabase
    .from("exercise_records")
    .select("created_at")
    .eq("user_id", userId);
  const uniqueDays = new Set((allRecords || []).map((r) => r.created_at.split("T")[0]));

  // 5. 错词 — try Supabase first, fall back to localStorage
  let wrongCount = 0;
  const { count: sbWrong, error: sbWrongErr } = await supabase
    .from("wrong_words")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);
  if (!sbWrongErr && sbWrong != null) {
    wrongCount = sbWrong;
  } else {
    try {
      const localWrong = JSON.parse(localStorage.getItem(`cet4_wrong_${userId}`)) || [];
      wrongCount = localWrong.length;
    } catch { wrongCount = 0; }
  }

  return {
    totalQuestions,
    totalCorrect,
    overallAccuracy: totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0,
    sectionStats,
    dailyTrend: Object.values(dailyMap),
    vocabMastered: vocabCount || 0,
    streakDays: uniqueDays.size,
    wrongWords: wrongCount || 0,
  };
}
