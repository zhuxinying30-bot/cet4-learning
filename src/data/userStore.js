const KEYS = {
  currentUser: "cet4_current_user",
  users: "cet4_users",
  progress: "cet4_progress",
  wrongWords: "cet4_wrong_words",
};

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)) || null; } catch { return null; }
}
function write(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// ── 用户账户 ──
export function register(name, email, password) {
  const users = read(KEYS.users) || {};
  if (users[email]) return { ok: false, error: "该邮箱已注册" };
  const user = { id: Date.now().toString(), name, email, password, createdAt: new Date().toISOString() };
  users[email] = user;
  write(KEYS.users, users);
  return { ok: true, user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt } };
}

export function login(email, password) {
  const users = read(KEYS.users) || {};
  const user = users[email];
  if (!user) return { ok: false, error: "用户不存在" };
  if (user.password !== password) return { ok: false, error: "密码错误" };
  const session = { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
  write(KEYS.currentUser, session);
  return { ok: true, user: session };
}

export function logout() {
  localStorage.removeItem(KEYS.currentUser);
}

export function getCurrentUser() {
  return read(KEYS.currentUser);
}

// ── 学习进度 ──
function getProgressKey() {
  const user = getCurrentUser();
  return user ? `cet4_progress_${user.id}` : null;
}

function getDefaultProgress() {
  return { knownWords: [], unknownWords: [], todayCount: 0, lastStudyDate: "", streak: 0, dailyGoal: 50 };
}

export function loadProgress() {
  const key = getProgressKey();
  if (!key) return getDefaultProgress();
  const progress = read(key) || getDefaultProgress();
  const today = new Date().toDateString();
  if (progress.lastStudyDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    progress.todayCount = 0;
    progress.streak = progress.lastStudyDate === yesterday ? progress.streak + 1 : 1;
  }
  progress.lastStudyDate = today;
  saveProgress(progress);
  return progress;
}

export function saveProgress(progress) {
  const key = getProgressKey();
  if (key) write(key, progress);
}

export function markWordKnown(wordId) {
  const p = loadProgress();
  if (!p.knownWords.includes(wordId)) {
    p.knownWords.push(wordId);
    p.todayCount++;
  }
  p.unknownWords = p.unknownWords.filter((id) => id !== wordId);
  saveProgress(p);
  return p;
}

export function markWordUnknown(wordId) {
  const p = loadProgress();
  if (!p.unknownWords.includes(wordId) && !p.knownWords.includes(wordId)) {
    p.unknownWords.push(wordId);
    p.todayCount++;
  }
  saveProgress(p);
  return p;
}

// ── 错词本 ──
function getWrongUserId(supabaseUid) {
  if (supabaseUid) return supabaseUid;
  const localUser = getCurrentUser();
  return localUser?.id || null;
}

export function getWrongWords(supabaseUid) {
  const uid = getWrongUserId(supabaseUid);
  if (!uid) return [];
  return read(`cet4_wrong_${uid}`) || [];
}

export function addWrongWord(wordId, supabaseUid) {
  const uid = getWrongUserId(supabaseUid);
  if (!uid) return;
  const key = `cet4_wrong_${uid}`;
  const list = read(key) || [];
  if (!list.includes(wordId)) {
    list.push(wordId);
    write(key, list);
  }
}

export function removeWrongWord(wordId, supabaseUid) {
  const uid = getWrongUserId(supabaseUid);
  if (!uid) return;
  const key = `cet4_wrong_${uid}`;
  const list = (read(key) || []).filter((id) => id !== wordId);
  write(key, list);
}
