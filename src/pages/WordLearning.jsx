import { useState, useCallback, useEffect } from "react";
import WordCard from "../components/WordCard";
import ProgressBar from "../components/ProgressBar";
import StatCard from "../components/StatCard";
import { getRandomWord, loadVocabulary } from "../lib/vocabulary";
import { addWrongWord } from "../data/userStore";
import { recordExercise } from "../lib/stats";
import { addToReviewQueue } from "../lib/ebbinghaus";

const GROUP_SIZE = 12;
const STORAGE_KEY = "cet4_wordlearn_state";

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export default function WordLearning({ user }) {
  const saved = loadState();

  const [vocabReady, setVocabReady] = useState(false);
  const [category, setCategory] = useState(saved?.category || "high");
  const [groupKnown, setGroupKnown] = useState(saved?.groupKnown || []);
  const [groupUnknown, setGroupUnknown] = useState(saved?.groupUnknown || []);
  const [showCelebration, setShowCelebration] = useState(
    saved?.showCelebration || false
  );
  const [celebrationData, setCelebrationData] = useState(
    saved?.celebrationData || null
  );
  const [totalGroups, setTotalGroups] = useState(saved?.totalGroups || 0);

  const excludeIds = [...groupKnown, ...groupUnknown];
  const groupProgress = excludeIds.length;

  const [currentWord, setCurrentWord] = useState(() => {
    if (saved?.currentWordId) {
      const w = getRandomWord(category, []);
      return w;
    }
    return getRandomWord(category, excludeIds);
  });

  useEffect(() => {
    loadVocabulary().then(() => setVocabReady(true));
  }, []);

  // Persist state on every meaningful change
  useEffect(() => {
    saveState({
      category,
      groupKnown,
      groupUnknown,
      showCelebration,
      celebrationData,
      totalGroups,
    });
  }, [category, groupKnown, groupUnknown, showCelebration, celebrationData, totalGroups]);

  const nextWord = useCallback(() => {
    const newExclude = [...groupKnown, ...groupUnknown];
    if (newExclude.length >= GROUP_SIZE) return;
    setCurrentWord(getRandomWord(category, newExclude));
  }, [category, groupKnown, groupUnknown]);

  const handleKnown = (word) => {
    const newKnown = [...groupKnown, word.id];
    setGroupKnown(newKnown);
    recordExercise(user?.id, "vocabulary", word.id, true);
    checkGroupComplete(newKnown, groupUnknown);
    if (newKnown.length + groupUnknown.length < GROUP_SIZE) {
      setCurrentWord(getRandomWord(category, [...newKnown, ...groupUnknown]));
    }
  };

  const handleUnknown = (word) => {
    const newUnknown = [...groupUnknown, word.id];
    setGroupUnknown(newUnknown);
    recordExercise(user?.id, "vocabulary", word.id, false);
    addWrongWord(word.id, user?.id);
    checkGroupComplete(groupKnown, newUnknown);
  };

  const handleNext = () => {
    if (groupKnown.length + groupUnknown.length >= GROUP_SIZE) return;
    setCurrentWord(getRandomWord(category, [...groupKnown, ...groupUnknown]));
  };

  const checkGroupComplete = async (known, unknown) => {
    if (known.length + unknown.length >= GROUP_SIZE) {
      if (unknown.length > 0) {
        await addToReviewQueue(user?.id, [...unknown]);
      }
      setCelebrationData({
        known: known.length,
        unknown: unknown.length,
        groupNum: totalGroups + 1,
      });
      setShowCelebration(true);
      setTotalGroups((t) => t + 1);
    }
  };

  const startNewGroup = () => {
    setGroupKnown([]);
    setGroupUnknown([]);
    setShowCelebration(false);
    setCelebrationData(null);
    setCurrentWord(getRandomWord(category, []));
  };

  const handleCategorySwitch = (cat) => {
    if (cat === category) return;
    setCategory(cat);
    setGroupKnown([]);
    setGroupUnknown([]);
    setShowCelebration(false);
    setCelebrationData(null);
    setCurrentWord(getRandomWord(cat, []));
  };

  // Celebration screen
  if (showCelebration && celebrationData) {
    return (
      <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
        <div
          onClick={startNewGroup}
          className="max-w-md mx-auto text-center cursor-pointer animate-fade-in-up"
        >
          {/* Creative celebration */}
          <div className="relative mb-8">
            <div className="text-8xl animate-float">🏆</div>
            <div className="absolute -top-4 -right-4 text-3xl animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              ⭐
            </div>
            <div className="absolute -bottom-2 -left-4 text-2xl animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              ✨
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-3">
            第 {celebrationData.groupNum} 组完成！
          </h1>

          <div className="bg-dark-800 border border-accent/30 rounded-2xl p-6 mb-6">
            <div className="text-5xl font-bold gradient-text mb-4">
              {celebrationData.known}/{GROUP_SIZE}
            </div>
            <p className="text-text-secondary mb-4">
              {celebrationData.known >= 10
                ? "太棒了！你的词汇量正在飞速增长！🚀"
                : celebrationData.known >= 7
                ? "不错！继续加油，四级词汇不是问题！💪"
                : "别灰心！每个单词都是进步的阶梯！📚"}
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <span className="text-green-400">✓ {celebrationData.known} 认识</span>
              <span className="text-red-400">✗ {celebrationData.unknown} 不认识</span>
            </div>
            {celebrationData.unknown > 0 && (
              <p className="text-text-secondary text-xs mt-4">
                {celebrationData.unknown} 个错词已加入复习本，随时可以复习
              </p>
            )}
          </div>

          <div className="text-text-secondary text-sm animate-pulse">
            点击任意位置开始下一组
          </div>
        </div>
      </div>
    );
  }

  if (!vocabReady) {
    return <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center"><p className="text-text-secondary">加载词库...</p></div>;
  }

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-white mb-2">单词学习</h1>
        </div>

        {/* Mode Selector */}
        <div className="flex justify-center gap-3 mb-6">
          <button onClick={() => handleCategorySwitch("high")}
            className={`px-6 py-2.5 rounded-xl text-sm font-semibold card-transition cursor-pointer ${
              category === "high" ? "bg-amber-500 text-white shadow-lg" : "bg-dark-800 border border-dark-600 text-text-secondary hover:border-amber-500/30"
            }`}>
            🔥 高频词汇
          </button>
          <button onClick={() => handleCategorySwitch("core")}
            className={`px-6 py-2.5 rounded-xl text-sm font-semibold card-transition cursor-pointer ${
              category === "core" ? "bg-blue-500 text-white shadow-lg" : "bg-dark-800 border border-dark-600 text-text-secondary hover:border-blue-500/30"
            }`}>
            📘 核心词汇
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <StatCard icon="📝" label="本组已学" value={`${groupProgress}`} color="accent" />
          <StatCard icon="✅" label="认识" value={`${groupKnown.length}`} color="green" />
          <StatCard icon="📌" label="不认识" value={`${groupUnknown.length}`} color="orange" />
          <StatCard icon="🎯" label="目标" value={`${GROUP_SIZE}`} color="purple" />
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-text-secondary">
              {category === "high" ? "高频" : "核心"} · 第 {totalGroups + 1} 组
            </span>
            <span className="text-sm text-accent-light">{groupProgress}/{GROUP_SIZE}</span>
          </div>
          <ProgressBar value={(groupProgress / GROUP_SIZE) * 100} label="" />
        </div>

        <WordCard
          word={currentWord}
          onKnown={handleKnown}
          onUnknown={handleUnknown}
          onNext={handleNext}
          category={category}
        />
      </div>
    </div>
  );
}
