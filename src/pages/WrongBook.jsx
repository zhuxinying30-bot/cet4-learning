import { useState } from "react";
import { getWrongWords, removeWrongWord } from "../data/userStore";
import words from "../data/words";

const ROUNDS = [
  { name: "释义→单词", desc: "看中文释义，想起英文单词" },
  { name: "听力模式", desc: "听发音，猜出单词" },
  { name: "拼写模式", desc: "听发音，手动拼写" },
];

export default function WrongBook({ user }) {
  const [wrongIds, setWrongIds] = useState(() => getWrongWords(user?.id));
  const [reviewing, setReviewing] = useState(null); // { wordId, round }
  const [showAnswer, setShowAnswer] = useState(false);
  const [input, setInput] = useState("");

  const wrongWordList = wrongIds.map((id) => words.find((w) => w.id === id)).filter(Boolean);

  const startReview = (word) => {
    setReviewing({ wordId: word.id, round: 0 });
    setShowAnswer(false);
    setInput("");
  };

  const currentWord = reviewing ? words.find((w) => w.id === reviewing.wordId) : null;
  const currentRound = reviewing ? ROUNDS[reviewing.round] : null;

  const speakWord = () => {
    if (!currentWord) return;
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(currentWord.word);
    utter.rate = 0.85;
    utter.lang = "en-US";
    speechSynthesis.speak(utter);
  };

  // Round 0: show meaning, reveal word on click
  // Round 1: play audio, reveal on click
  // Round 2: type spelling, check

  const handleRoundAction = () => {
    if (reviewing.round === 0) {
      setShowAnswer(true);
      speakWord();
    } else if (reviewing.round === 1) {
      speakWord();
      setShowAnswer(true);
    }
  };

  const checkSpelling = () => {
    setShowAnswer(true);
    speakWord();
  };

  const advance = (correct) => {
    const nextRound = reviewing.round + 1;
    if (nextRound >= ROUNDS.length || correct === true) {
      removeWrongWord(reviewing.wordId, user?.id);
      setWrongIds((prev) => prev.filter((id) => id !== reviewing.wordId));
      setReviewing(null);
    } else {
      setReviewing({ ...reviewing, round: nextRound });
      setShowAnswer(false);
      setInput("");
    }
  };

  const handleRemove = (id) => {
    removeWrongWord(id, user?.id);
    setWrongIds((prev) => prev.filter((wid) => wid !== id));
  };

  if (reviewing && currentWord) {
    return (
      <div className="min-h-screen pt-20 px-4 pb-8">
        <div className="max-w-lg mx-auto text-center">
          <p className="text-text-secondary text-sm mb-4">
            {currentRound.name} — 第 {reviewing.round + 1}/{ROUNDS.length} 轮
          </p>

          <div className="bg-dark-800 border border-dark-600 rounded-2xl p-8 mb-6 min-h-[200px] flex flex-col items-center justify-center">
            {reviewing.round === 0 && (
              !showAnswer ? (
                <>
                  <p className="text-3xl font-bold text-white mb-4">{currentWord.meaning}</p>
                  <p className="text-text-secondary text-sm mb-6">想一想这个单词是什么？</p>
                  <button onClick={handleRoundAction}
                    className="px-6 py-2.5 bg-accent hover:bg-accent-light text-white rounded-xl card-transition cursor-pointer">
                    点击查看答案
                  </button>
                </>
              ) : (
                <>
                  <p className="text-5xl font-bold text-white mb-3">{currentWord.word}</p>
                  <p className="text-text-secondary">{currentWord.phonetic}</p>
                  <p className="text-text-secondary text-sm mt-2">{currentWord.meaning}</p>
                  <div className="flex gap-3 mt-6">
                    <button onClick={() => advance(false)} className="px-6 py-2 bg-red-500/20 text-red-400 rounded-xl card-transition cursor-pointer">不认识</button>
                    <button onClick={() => advance(true)} className="px-6 py-2 bg-green-500/20 text-green-400 rounded-xl card-transition cursor-pointer">认识</button>
                  </div>
                </>
              )
            )}

            {reviewing.round === 1 && (
              !showAnswer ? (
                <>
                  <button onClick={handleRoundAction}
                    className="w-20 h-20 bg-accent hover:bg-accent-light rounded-full flex items-center justify-center text-3xl mb-4 card-transition cursor-pointer">
                    🔊
                  </button>
                  <p className="text-text-secondary">点击播放，猜出单词</p>
                </>
              ) : (
                <>
                  <p className="text-4xl font-bold text-white mb-3">{currentWord.word}</p>
                  <p className="text-text-secondary">{currentWord.meaning}</p>
                  <button onClick={speakWord}
                    className="mt-4 px-4 py-2 bg-dark-700 rounded-lg text-sm text-text-secondary hover:text-white card-transition cursor-pointer">🔊 重播</button>
                  <div className="flex gap-3 mt-6">
                    <button onClick={() => advance(false)} className="px-6 py-2 bg-red-500/20 text-red-400 rounded-xl card-transition cursor-pointer">没猜对</button>
                    <button onClick={() => advance(true)} className="px-6 py-2 bg-green-500/20 text-green-400 rounded-xl card-transition cursor-pointer">猜对了</button>
                  </div>
                </>
              )
            )}

            {reviewing.round === 2 && (
              !showAnswer ? (
                <>
                  <button onClick={handleRoundAction}
                    className="w-16 h-16 bg-accent hover:bg-accent-light rounded-full flex items-center justify-center text-2xl mb-4 card-transition cursor-pointer">
                    🔊
                  </button>
                  <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
                    placeholder="输入拼写..." autoFocus
                    className="w-full bg-dark-700 border border-dark-600 rounded-xl px-4 py-3 text-white text-center
                               placeholder:text-text-secondary/40 focus:outline-none focus:border-accent card-transition mb-4" />
                  <button onClick={checkSpelling} disabled={!input.trim()}
                    className="px-6 py-2.5 bg-accent hover:bg-accent-light text-white rounded-xl card-transition cursor-pointer disabled:opacity-40">
                    检查
                  </button>
                </>
              ) : (
                <>
                  <p className="text-4xl font-bold text-white mb-2">{currentWord.word}</p>
                  <p className={input.trim().toLowerCase() === currentWord.word.toLowerCase() ? "text-green-400" : "text-red-400"}>
                    {input.trim().toLowerCase() === currentWord.word.toLowerCase() ? "拼写正确!" : `你的输入: ${input}`}
                  </p>
                  <div className="flex gap-3 mt-6">
                    <button onClick={() => { setShowAnswer(false); setInput(""); }} className="px-4 py-2 bg-dark-700 text-text-secondary rounded-xl card-transition cursor-pointer">再试</button>
                    <button onClick={() => advance(true)} className="px-4 py-2 bg-accent text-white rounded-xl card-transition cursor-pointer">完成</button>
                  </div>
                </>
              )
            )}
          </div>

          <button onClick={() => setReviewing(null)}
            className="text-text-secondary hover:text-white text-sm cursor-pointer">← 返回列表</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white text-center mb-2">错词本</h1>
        <p className="text-text-secondary text-center mb-8">
          {wrongWordList.length > 0 ? `共 ${wrongWordList.length} 个错词 — 点击复习进入3轮模式` : "暂无错词！"}
        </p>

        {wrongWordList.length === 0 ? (
          <div className="text-center py-20 animate-fade-in-up">
            <p className="text-6xl mb-4">🎉</p>
            <p className="text-text-secondary text-lg">太棒了！没有错词</p>
          </div>
        ) : (
          <div className="space-y-3">
            {wrongWordList.map((w) => (
              <div key={w.id} className="bg-dark-800 border border-dark-600 rounded-xl p-4 flex items-center justify-between card-transition hover:border-accent/30">
                <div>
                  <p className="text-lg font-semibold text-white">{w.meaning}</p>
                  <p className="text-sm text-text-secondary">{w.phonetic}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startReview(w)}
                    className="px-4 py-2 bg-accent hover:bg-accent-light text-white text-sm rounded-lg card-transition cursor-pointer">复习</button>
                  <button onClick={() => handleRemove(w.id)}
                    className="px-3 py-2 text-text-secondary hover:text-red-400 text-sm rounded-lg hover:bg-dark-700 card-transition cursor-pointer">移除</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
