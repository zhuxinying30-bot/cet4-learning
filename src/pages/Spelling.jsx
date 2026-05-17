import { useState, useEffect, useRef, useCallback } from "react";
import { getRandomWord, loadVocabulary } from "../lib/vocabulary";
import { addWrongWord } from "../data/userStore";
import { recordExercise } from "../lib/stats";
import { addToReviewQueue } from "../lib/ebbinghaus";

const GROUP_SIZE = 12;

export default function Spelling({ user }) {
  const [vocabReady, setVocabReady] = useState(false);
  const [word, setWord] = useState(null);

  useEffect(() => {
    loadVocabulary().then(() => {
      setVocabReady(true);
      setWord(getRandomWord("high"));
    });
  }, []);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [groupCount, setGroupCount] = useState(0);
  const [groupCorrect, setGroupCorrect] = useState([]);
  const [groupWrong, setGroupWrong] = useState([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const timerRef = useRef(null);

  const excludeIds = [...groupCorrect, ...groupWrong];
  const groupProgress = excludeIds.length;

  useEffect(() => {
    if (result === "wrong") {
      const utter = new SpeechSynthesisUtterance(word.word);
      utter.rate = 0.85;
      utter.lang = "en-US";
      speechSynthesis.speak(utter);
      timerRef.current = setTimeout(() => {
        setResult(null);
        setInput("");
      }, 3000);
    }
    return () => clearTimeout(timerRef.current);
  }, [result]);

  const completeGroup = useCallback(async (correct, wrong) => {
    if (wrong.length > 0) {
      await addToReviewQueue(user?.id, [...wrong]);
    }
    setShowCelebration(true);
  }, [user?.id]);

  // Watch for group completion
  useEffect(() => {
    if (groupCorrect.length + groupWrong.length >= GROUP_SIZE && !showCelebration) {
      completeGroup(groupCorrect, groupWrong);
    }
  }, [groupCorrect.length, groupWrong.length, showCelebration, completeGroup]);

  const check = () => {
    const isCorrect = input.trim().toLowerCase() === word.word.toLowerCase();
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    if (isCorrect) {
      setResult("correct");
      recordExercise(user?.id, "spelling", word.id, true);
      if (!groupCorrect.includes(word.id)) {
        setGroupCorrect((prev) => [...prev, word.id]);
      }
    } else {
      setResult("wrong");
    }
  };

  const next = () => {
    const wasWrong = result === "wrong" || !result;
    if (wasWrong) {
      addWrongWord(word.id, user?.id);
      recordExercise(user?.id, "spelling", word.id, false);
      if (!groupWrong.includes(word.id)) {
        setGroupWrong((prev) => [...prev, word.id]);
      }
    }
    setWord(getRandomWord("high", [...excludeIds, word.id]));
    setInput("");
    setResult(null);
    setAttempts(0);
  };

  const startNewGroup = () => {
    setGroupCorrect([]);
    setGroupWrong([]);
    setShowCelebration(false);
    setWord(getRandomWord("high", []));
    setInput("");
    setResult(null);
    setAttempts(0);
    setGroupCount((c) => c + 1);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !result) check();
    if (e.key === "Enter" && result === "correct") next();
  };

  if (!vocabReady || !word) {
    return <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center"><p className="text-text-secondary">加载词库...</p></div>;
  }

  // Celebration screen
  if (showCelebration) {
    const correct = groupCorrect.length;
    return (
      <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
        <div onClick={startNewGroup} className="max-w-md mx-auto text-center cursor-pointer animate-fade-in-up">
          <div className="relative mb-8">
            <div className="text-8xl animate-float">✍️</div>
            <div className="absolute -top-4 -right-4 text-3xl animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              ⭐
            </div>
            <div className="absolute -bottom-2 -left-4 text-2xl animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              ✨
            </div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-3">拼写组完成！</h1>

          <div className="bg-dark-800 border border-accent/30 rounded-2xl p-6 mb-6">
            <div className="text-5xl font-bold gradient-text mb-4">
              {correct}/{GROUP_SIZE}
            </div>
            <p className="text-text-secondary mb-4">
              {correct >= 10
                ? "拼写达人！你是单词拼写大师！🏆"
                : correct >= 7
                ? "表现不错！继续练习，拼写会越来越好！✏️"
                : "多加练习，拼写是记忆单词的最好方式！💪"}
            </p>
            <div className="flex justify-center gap-4 text-sm">
              <span className="text-green-400">✓ {correct} 正确</span>
              <span className="text-red-400">✗ {GROUP_SIZE - correct} 错误</span>
            </div>
            {GROUP_SIZE - correct > 0 && (
              <p className="text-text-secondary text-xs mt-4">
                错词已加入复习本，随时可以复习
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

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-lg mx-auto text-center">
        <h1 className="text-3xl font-bold text-white mb-2">拼写模式</h1>
        <p className="text-text-secondary mb-2">看中文释义，拼写英文单词</p>
        <p className="text-text-secondary text-xs mb-6">
          第 {groupCount + 1} 组 · {groupProgress}/{GROUP_SIZE}
        </p>

        {/* Group progress bar */}
        <div className="w-full h-1.5 bg-dark-700 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all"
            style={{ width: `${(groupProgress / GROUP_SIZE) * 100}%` }}
          />
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-8 mb-6 animate-fade-in-up">
          <p className="text-4xl font-bold text-white mb-2">{word.meaning}</p>
          <p className="text-text-secondary text-sm">{word.exampleCn}</p>
        </div>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={result === "wrong"}
          placeholder="输入英文拼写..."
          autoFocus
          className="w-full bg-dark-800 border border-dark-600 rounded-xl px-5 py-4
                     text-white text-lg text-center placeholder:text-text-secondary/40
                     focus:outline-none focus:border-accent card-transition mb-4"
        />

        {result === "wrong" && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-4 animate-fade-in-up">
            <p className="text-red-400 text-sm">正确答案（3秒后可重新输入）</p>
            <p className="text-3xl font-bold text-white mt-1">{word.word}</p>
            <p className="text-text-secondary text-sm mt-1">{word.phonetic}</p>
          </div>
        )}

        {result === "correct" && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 mb-4 animate-fade-in-up">
            <p className="text-green-400 text-lg font-semibold">
              {attempts > 1 ? `经过 ${attempts} 次尝试，正确!` : "正确!"}
            </p>
            <p className="text-white text-xl mt-1">{word.word}</p>
          </div>
        )}

        {!result ? (
          <button onClick={check} disabled={!input.trim()}
            className="w-full py-3 bg-accent hover:bg-accent-light text-white font-semibold
                       rounded-xl card-transition shadow-lg shadow-accent-glow cursor-pointer
                       disabled:opacity-40 disabled:cursor-not-allowed">
            检查拼写
          </button>
        ) : result === "wrong" ? (
          <button onClick={next}
            className="w-full py-3 bg-dark-700 border border-dark-600 hover:border-accent/50
                       text-text-secondary rounded-xl card-transition cursor-pointer text-sm">
            跳过，下一个
          </button>
        ) : (
          <button onClick={next}
            className="w-full py-3 bg-dark-700 border border-dark-600 hover:border-accent/50
                       text-white font-semibold rounded-xl card-transition cursor-pointer">
            下一个单词
          </button>
        )}
      </div>
    </div>
  );
}
