import { supabase } from "./supabase";
import staticWords from "../data/words";

let dynWords = [];
let loaded = false;
let loadPromise = null;

export async function loadVocabulary() {
  if (loaded) return;
  if (loadPromise) {
    await loadPromise;
    return;
  }
  loadPromise = (async () => {
    const { data, error } = await supabase
      .from("cet4_vocabulary")
      .select("id,word,phonetic,meaning,example,example_cn,category");
    if (!error && data) {
      dynWords = data.map((r) => ({
        id: r.id,
        word: r.word,
        phonetic: r.phonetic,
        meaning: r.meaning,
        example: r.example,
        exampleCn: r.example_cn,
        category: r.category,
      }));
    }
    loaded = true;
  })();
  await loadPromise;
}

export function getAllWords() {
  return [...staticWords, ...dynWords];
}

export function getDynamicWordCount() {
  return dynWords.length;
}

// Track recently used words to avoid repetition
const recentUsed = new Set();
const RECENT_WINDOW = 30;

function markUsed(wordId) {
  recentUsed.add(wordId);
  if (recentUsed.size > RECENT_WINDOW) {
    const first = recentUsed.values().next().value;
    recentUsed.delete(first);
  }
}

function poolPick(pool) {
  const fresh = pool.filter((w) => !recentUsed.has(w.id));
  const candidates = fresh.length > 0 ? fresh : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function getRandomWord(category = "high", excludeIds = []) {
  const all = getAllWords();
  const pool = all.filter((w) => w.category === category && !excludeIds.includes(w.id));
  let picked;
  if (pool.length > 0) {
    picked = poolPick(pool);
  } else {
    const crossPool = all.filter((w) => !excludeIds.includes(w.id));
    if (crossPool.length > 0) {
      picked = poolPick(crossPool);
    } else {
      picked = all[Math.floor(Math.random() * all.length)];
    }
  }
  markUsed(picked.id);
  return picked;
}

export function getWordsByCategory(category) {
  return getAllWords().filter((w) => w.category === category);
}

/**
 * Insert AI-generated words directly into Supabase.
 * Used by AdminVocabulary after calling the generate API.
 */
export async function insertVocabularyWords(words) {
  const rows = words.map((w) => ({
    word: w.word,
    phonetic: w.phonetic,
    meaning: w.meaning,
    example: w.example,
    example_cn: w.exampleCn,
    category: w.category,
  }));

  const { error } = await supabase.from("cet4_vocabulary").upsert(rows, { onConflict: "word" });
  if (error) throw error;
  // Refresh cache
  loaded = false;
  loadPromise = null;
  await loadVocabulary();
}
