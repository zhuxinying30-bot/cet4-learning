import { useState, useEffect, useCallback } from "react";
import {
  getReviewQueue,
  removeFromReviewQueue,
} from "../lib/ebbinghaus";

export default function useEbbinghaus(user) {
  const [reviewWords, setReviewWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);

  const userId = user?.id;

  useEffect(() => {
    let cancelled = false;
    getReviewQueue(userId).then((words) => {
      if (!cancelled) {
        setReviewWords(words);
        setLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [userId, version]);

  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  const markReviewed = useCallback(
    async (wordId) => {
      await removeFromReviewQueue(userId, wordId);
      // Optimistically remove from local state
      setReviewWords((prev) => prev.filter((w) => String(w.id) !== String(wordId)));
    },
    [userId]
  );

  return {
    reviewWords,
    reviewCount: reviewWords.length,
    markReviewed,
    loading,
  };
}
