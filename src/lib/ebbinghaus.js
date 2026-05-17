import { supabase } from "./supabase";
import words from "../data/words";

// Add word IDs to the review queue (called after completing a 12-word group)
export async function addToReviewQueue(userId, wordIds) {
  if (!userId || !wordIds.length) return;
  const rows = wordIds.map((wordId) => ({
    user_id: userId,
    word_id: String(wordId),
  }));
  await supabase.from("review_queue").upsert(rows, {
    onConflict: "user_id,word_id",
    ignoreDuplicates: true,
  });
}

// Get all review queue word IDs for a user
async function getReviewQueueIds(userId) {
  if (!userId) return [];
  const { data, error } = await supabase
    .from("review_queue")
    .select("word_id")
    .eq("user_id", userId);
  if (error) return [];
  return data.map((r) => r.word_id);
}

// Get all review queue words with full word data
export async function getReviewQueue(userId) {
  const ids = await getReviewQueueIds(userId);
  return ids
    .map((id) => words.find((w) => String(w.id) === id))
    .filter(Boolean);
}

// Get review queue count
export async function getReviewQueueCount(userId) {
  if (!userId) return 0;
  const { count, error } = await supabase
    .from("review_queue")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId);
  if (error) return 0;
  return count;
}

// Remove a word from the review queue (user remembers it)
export async function removeFromReviewQueue(userId, wordId) {
  if (!userId) return;
  await supabase
    .from("review_queue")
    .delete()
    .eq("user_id", userId)
    .eq("word_id", String(wordId));
}

// Check if a word is in the review queue
export async function isInReviewQueue(userId, wordId) {
  if (!userId) return false;
  const { data } = await supabase
    .from("review_queue")
    .select("id")
    .eq("user_id", userId)
    .eq("word_id", String(wordId))
    .maybeSingle();
  return !!data;
}
