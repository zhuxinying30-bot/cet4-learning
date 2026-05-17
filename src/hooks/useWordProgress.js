import { useState, useCallback } from "react";

export default function useWordProgress() {
  const [knownWords, setKnownWords] = useState([]);
  const [unknownWords, setUnknownWords] = useState([]);
  const [todayCount, setTodayCount] = useState(0);

  const markKnown = useCallback((word) => {
    setKnownWords((prev) => [...prev, word.id]);
    setTodayCount((prev) => prev + 1);
  }, []);

  const markUnknown = useCallback((word) => {
    setUnknownWords((prev) => [...prev, word.id]);
    setTodayCount((prev) => prev + 1);
  }, []);

  const dailyGoal = 50;
  const progress = Math.min((todayCount / dailyGoal) * 100, 100);

  return {
    knownWords,
    unknownWords,
    todayCount,
    dailyGoal,
    progress,
    markKnown,
    markUnknown,
  };
}
