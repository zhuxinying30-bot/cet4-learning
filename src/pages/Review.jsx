import { useState, useRef } from "react";
import useEbbinghaus from "../hooks/useEbbinghaus";

const GROUP_SIZE = 12;

export default function Review({ user }) {
  const { reviewWords, markReviewed, loading } = useEbbinghaus(user);
  const [groupStart, setGroupStart] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [doneIds, setDoneIds] = useState([]);
  const [showWord, setShowWord] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);
  const [rememberedCount, setRememberedCount] = useState(0);
  const synthRef = useRef(window.speechSynthesis);

  const groupSlice = reviewWords.slice(groupStart, groupStart + GROUP_SIZE);
  const groupSize = Math.min(GROUP_SIZE, reviewWords.length - groupStart);
  const remaining = groupSlice.filter((w) => !doneIds.includes(w.id));
  const current = remaining[currentIdx] || null;

  const speak = (text) => {
    synthRef.current.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.9;
    utter.lang = "en-US";
    synthRef.current.speak(utter);
  };

  const advance = () => {
    setFlipped(false);
    setShowWord(false);
    setTimeout(() => {
      if (currentIdx >= remaining.length - 1) {
        setCurrentIdx(0);
      }
      setShowWord(true);
    }, 150);
  };

  const handleRemember = () => {
    if (!current) return;
    markReviewed(current.id);
    setDoneIds((prev) => [...prev, current.id]);
    setRememberedCount((c) => c + 1);
    advance();
  };

  const handleForget = () => {
    if (!current) return;
    setDoneIds((prev) => [...prev, current.id]);
    advance();
  };

  // Check group completion via effect
  const groupComplete = doneIds.length >= groupSize && groupSize > 0 && !showCelebration;
  if (groupComplete) {
    setTimeout(() => setShowCelebration(true), 200);
  }

  const startNextGroup = () => {
    const nextStart = groupStart + GROUP_SIZE;
    setShowCelebration(false);
    if (nextStart >= reviewWords.length) {
      setGroupStart(0);
    } else {
      setGroupStart(nextStart);
    }
    setDoneIds([]);
    setCurrentIdx(0);
    setFlipped(false);
    setShowWord(true);
    setRememberedCount(0);
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
        <div className="text-center animate-fade-in-up">
          <div className="text-4xl mb-4 animate-pulse">⏳</div>
          <p className="text-text-secondary">加载复习数据...</p>
        </div>
      </div>
    );
  }

  if (reviewWords.length === 0) {
    return (
      <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
        <div className="text-center animate-fade-in-up">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-bold text-white mb-2">复习本为空</h1>
          <p className="text-text-secondary">
            完成一组单词学习后，错词会自动加入复习本
          </p>
          <p className="text-text-secondary text-sm mt-4">
            去 <span className="text-accent-light">单词学习</span> 或 <span className="text-accent-light">拼写</span> 开始学习吧
          </p>
        </div>
      </div>
    );
  }

  const groupNum = Math.floor(groupStart / GROUP_SIZE) + 1;
  const totalGroups = Math.ceil(reviewWords.length / GROUP_SIZE);

  // Celebration for current group
  if (showCelebration) {
    const groupDoneWords = reviewWords.filter((w) => doneIds.includes(w.id));
    const remembered = groupSlice.filter(
      (w) => doneIds.includes(w.id) && !reviewWords.slice(groupStart, groupStart + GROUP_SIZE).includes(w)
    ).length;
    const actualRemembered = doneIds.filter((id) => {
      // words that were marked as remembered (removed from queue)
      return !reviewWords.some((w) => w.id === id);
    }).length;

    return (
      <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
        <div onClick={startNextGroup} className="max-w-md mx-auto text-center cursor-pointer animate-fade-in-up">
          <div className="relative mb-8">
            <div className="text-8xl animate-float">📚</div>
            <div className="absolute -top-4 -right-4 text-3xl animate-fade-in-up" style={{ animationDelay: "0.3s" }}>⭐</div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-3">
            第 {groupNum} 组复习完成！
          </h1>
          <div className="bg-dark-800 border border-accent/30 rounded-2xl p-6 mb-6">
            <div className="text-5xl font-bold gradient-text mb-4">
              {doneIds.length}/{groupSize}
            </div>
            <p className="text-text-secondary mb-4">
              {rememberedCount >= groupSize * 0.7
                ? "太棒了！大部分单词都记住了！🌟"
                : "继续加油！坚持复习是记忆的关键！💪"}
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <span className="text-green-400">✓ 记住了 {rememberedCount} 个</span>
              <span className="text-amber-400">⟳ 需再复习 {doneIds.length - rememberedCount} 个</span>
            </div>
            <p className="text-text-secondary text-xs mt-4">
              记住的单词已从复习本移除，忘记的单词会保留
            </p>
          </div>
          <div className="text-text-secondary text-sm animate-pulse">
            {groupStart + GROUP_SIZE < reviewWords.length
              ? `点击进入第 ${groupNum + 1}/${totalGroups} 组`
              : "点击完成全部复习"}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-white">复习本</h1>
        </div>

        <div className="text-center mb-4">
          <p className="text-text-secondary text-sm">
            第 {groupNum}/{totalGroups} 组 · 本组 {groupSize} 个
            {" · "}已完成 {doneIds.length}/{groupSize}
          </p>
        </div>

        <div className="w-full h-1.5 bg-dark-700 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all"
            style={{ width: `${(doneIds.length / groupSize) * 100}%` }}
          />
        </div>

        {current && showWord && (
          <div className="bg-dark-800 border border-dark-600 rounded-2xl p-8 mb-6 animate-fade-in-up">
            <div className="text-center">
              <p className="text-4xl font-bold text-white mb-2">{current.word}</p>
              <p className="text-text-secondary text-lg mb-4">{current.phonetic}</p>

              {flipped ? (
                <div className="animate-fade-in-up">
                  <div className="w-full h-px bg-dark-600 mb-4" />
                  <p className="text-text-secondary text-sm mb-1">释义</p>
                  <p className="text-white text-lg mb-4">{current.meaning}</p>
                  <p className="text-text-secondary text-sm mb-1">例句</p>
                  <p className="text-text-secondary italic text-sm mb-1">{current.example}</p>
                  <p className="text-text-secondary text-xs">{current.exampleCn}</p>
                  <button
                    onClick={() => speak(current.example)}
                    className="mt-4 px-4 py-2 rounded-lg bg-dark-700 border border-dark-600
                               text-text-secondary hover:border-accent/50 card-transition cursor-pointer text-sm"
                  >
                    🔊 听发音
                  </button>
                </div>
              ) : (
                <div className="flex justify-center gap-3 mt-6">
                  <button
                    onClick={() => speak(current.word)}
                    className="px-4 py-2 rounded-lg bg-dark-700 border border-dark-600
                               text-text-secondary hover:border-accent/50 card-transition cursor-pointer text-sm"
                  >
                    🔊 听发音
                  </button>
                  <button
                    onClick={() => setFlipped(true)}
                    className="px-6 py-2 rounded-lg bg-accent text-white
                               hover:bg-accent-light card-transition cursor-pointer text-sm"
                  >
                    查看释义
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {current && flipped && (
          <div className="flex justify-center gap-3">
            <button
              onClick={handleForget}
              className="px-6 py-2.5 rounded-xl bg-dark-700 border border-dark-600
                         text-text-secondary hover:border-accent/50 card-transition cursor-pointer text-sm"
            >
              忘记了
            </button>
            <button
              onClick={handleRemember}
              className="px-6 py-2.5 rounded-xl bg-accent text-white
                         hover:bg-accent-light card-transition shadow-lg shadow-accent-glow cursor-pointer text-sm"
            >
              我记住了
            </button>
          </div>
        )}

        {current && !flipped && (
          <div className="flex justify-center mt-4">
            <p className="text-text-secondary text-xs">
              努力回忆这个单词的意思，然后点击"查看释义"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
