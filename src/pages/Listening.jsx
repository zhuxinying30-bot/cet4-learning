import { useState, useRef, useCallback, useEffect } from "react";
import { getListeningData } from "../data/listening";
import { recordExercise } from "../lib/stats";

const DIFFICULTIES = [
  { key: "beginner", label: "初级", color: "bg-green-500" },
  { key: "intermediate", label: "中级", color: "bg-yellow-500" },
  { key: "advanced", label: "高级", color: "bg-red-500" },
];
const RATES = [0.75, 1, 1.25];
const GAP_MS = 500;

function shuffleOptions(questions) {
  return questions.map((q) => {
    const indexed = q.options.map((text, i) => ({ text, originalIdx: i }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const newAnswer = indexed.findIndex((item) => item.originalIdx === q.answer);
    return {
      ...q,
      options: indexed.map((item) => item.text),
      answer: newAnswer,
    };
  });
}

function BilingualSection({ sentences, translations }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left cursor-pointer"
      >
        <h3 className="text-white font-semibold">原文 + 译文</h3>
        <span className="text-text-secondary text-sm">{open ? "收起 ▲" : "展开 ▼"}</span>
      </button>
      {open && (
        <div className="mt-4 space-y-3 animate-fade-in-up">
          {sentences.map((s, i) => (
            <div key={i} className="bg-dark-700 rounded-lg px-4 py-3">
              <p className="text-white text-sm leading-relaxed">{s}</p>
              <p className="text-text-secondary text-sm mt-1 leading-relaxed">
                {translations[i] || ""}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Listening({ user }) {
  const [difficulty, setDifficulty] = useState("intermediate");
  const [item, setItem] = useState(() => {
    const it = getListeningData("intermediate");
    return { ...it, questions: it.questions ? shuffleOptions(it.questions) : [] };
  });
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [rateIdx, setRateIdx] = useState(1);
  const synthRef = useRef(window.speechSynthesis);
  const timerRef = useRef(null);

  // Quiz state
  const [selected, setSelected] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(null);

  const rate = RATES[rateIdx];
  const sentences = item.sentences;

  const stop = useCallback(() => {
    synthRef.current.cancel();
    clearTimeout(timerRef.current);
  }, []);

  const speak = useCallback((i) => {
    stop();
    if (i >= sentences.length) {
      setPlaying(false);
      setPaused(false);
      setFinished(true);
      return;
    }
    setIdx(i);
    setPlaying(true);
    setPaused(false);
    const utter = new SpeechSynthesisUtterance(sentences[i]);
    utter.rate = rate;
    utter.lang = "en-US";
    utter.onend = () => { timerRef.current = setTimeout(() => speak(i + 1), GAP_MS); };
    synthRef.current.speak(utter);
  }, [sentences, rate, stop]);

  useEffect(() => { return () => stop(); }, [stop]);

  useEffect(() => {
    if (playing && !paused) {
      stop();
      const utter = new SpeechSynthesisUtterance(sentences[idx]);
      utter.rate = rate;
      utter.lang = "en-US";
      utter.onend = () => { timerRef.current = setTimeout(() => speak(idx + 1), GAP_MS); };
      synthRef.current.speak(utter);
    }
  }, [rate]);

  const resetAll = (diff) => {
    stop();
    setDifficulty(diff);
    const newItem = getListeningData(diff);
    setItem({ ...newItem, questions: newItem.questions ? shuffleOptions(newItem.questions) : [] });
    setIdx(0);
    setPlaying(false);
    setPaused(false);
    setFinished(false);
    setSelected({});
    setQuizSubmitted(false);
    setQuizScore(null);
  };

  const handleDifficulty = (d) => resetAll(d);

  const handlePlay = () => {
    if (finished) { setIdx(0); setFinished(false); setQuizSubmitted(false); setSelected({}); setQuizScore(null); speak(0); }
    else if (paused) { setPaused(false); speak(idx); }
    else speak(0);
  };

  // ── Quiz handlers ──
  const handleSelect = (qIdx, optIdx) => {
    if (quizSubmitted) return;
    setSelected((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleQuizSubmit = async () => {
    const questions = item.questions;
    let correctCount = 0;
    questions.forEach((q, qi) => {
      if (selected[qi] === q.answer) correctCount++;
    });
    setQuizScore({ correct: correctCount, total: questions.length });
    setQuizSubmitted(true);

    if (user) {
      for (let qi = 0; qi < questions.length; qi++) {
        const isCorrect = selected[qi] === questions[qi].answer;
        await recordExercise(user.id, "listening", questions[qi].question, isCorrect);
      }
    }
  };

  const questions = item.questions || [];
  const allAnswered = questions.every((_, qi) => selected[qi] !== undefined);

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-2xl mx-auto">
        {/* Difficulty selector */}
        <div className="flex justify-center gap-2 mb-6">
          {DIFFICULTIES.map((d) => (
            <button key={d.key} onClick={() => handleDifficulty(d.key)}
              className={`px-5 py-2 rounded-xl text-sm font-medium card-transition cursor-pointer ${
                difficulty === d.key ? `${d.color} text-white` : "bg-dark-800 border border-dark-600 text-text-secondary"
              }`}>
              {d.label}
            </button>
          ))}
        </div>

        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-white">{item.title}</h1>
        </div>

        {/* Karaoke text */}
        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6 mb-4 min-h-[200px]">
          {sentences.map((s, i) => (
            <p key={i} className={`text-lg leading-relaxed transition-all duration-300 py-1 ${
              i === idx && playing && !paused
                ? "text-white text-xl font-semibold bg-accent/20 rounded-lg px-3 -mx-3"
                : i < idx ? "text-text-secondary/50" : "text-text-secondary"
            }`}>{s}</p>
          ))}
        </div>

        {/* Progress */}
        <div className="w-full h-1 bg-dark-700 rounded-full mb-4 overflow-hidden">
          <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${((idx + (playing && !paused ? 0.5 : 0)) / sentences.length) * 100}%` }} />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <button onClick={handlePlay}
            className="w-14 h-14 rounded-full bg-accent hover:bg-accent-light text-white text-xl
                       card-transition shadow-lg shadow-accent-glow cursor-pointer">
            {playing && !paused ? "⏸" : "▶"}
          </button>
          <button onClick={() => setRateIdx((r) => (r + 1) % 3)}
            className="px-3 py-2 rounded-lg bg-dark-700 border border-dark-600 text-text-secondary
                       hover:border-accent/50 card-transition cursor-pointer text-sm font-mono">
            {rate}x
          </button>
          <button onClick={() => resetAll(difficulty)}
            className="px-3 py-2 rounded-lg bg-dark-700 border border-dark-600 text-text-secondary
                       hover:border-accent/50 card-transition cursor-pointer text-sm">
            换一篇
          </button>
        </div>

        {/* Post-play: Quiz first, then vocab/phrases/bilingual */}
        {finished && (
          <div className="animate-fade-in-up space-y-4">
            {/* Quiz questions */}
            {questions.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-white font-semibold text-center">听力理解</h3>
                {questions.map((q, qi) => (
                  <div
                    key={qi}
                    className={`bg-dark-800 border rounded-2xl p-5 card-transition ${
                      quizSubmitted
                        ? selected[qi] === q.answer
                          ? "border-green-500/50"
                          : "border-red-500/50"
                        : "border-dark-600"
                    }`}
                  >
                    <p className="text-white font-medium mb-3">
                      <span className="text-accent-light mr-2">Q{qi + 1}.</span>
                      {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => {
                        let btnClass = "border-dark-600 text-text-secondary hover:border-accent/30";
                        if (quizSubmitted) {
                          if (oi === q.answer) {
                            btnClass = "border-green-500 bg-green-500/10 text-green-400";
                          } else if (selected[qi] === oi && oi !== q.answer) {
                            btnClass = "border-red-500 bg-red-500/10 text-red-400";
                          }
                        } else if (selected[qi] === oi) {
                          btnClass = "border-accent bg-accent/10 text-white";
                        }
                        return (
                          <button
                            key={oi}
                            onClick={() => handleSelect(qi, oi)}
                            className={`w-full text-left px-4 py-2.5 rounded-lg border text-sm card-transition cursor-pointer ${btnClass}`}
                          >
                            <span className="font-mono mr-2 text-xs opacity-60">
                              {String.fromCharCode(65 + oi)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && selected[qi] !== q.answer && (
                      <p className="mt-2 text-xs text-green-400">
                        ✓ 正确答案: {String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}
                      </p>
                    )}
                    {quizSubmitted && q.explanation && (
                      <p className="mt-2 text-xs text-text-secondary leading-relaxed bg-dark-700/50 rounded-lg px-3 py-2">
                        💡 {q.explanation}
                      </p>
                    )}
                  </div>
                ))}

                {/* Quiz submit / score */}
                <div className="flex justify-center">
                  {!quizSubmitted ? (
                    <button
                      onClick={handleQuizSubmit}
                      disabled={!allAnswered}
                      className={`px-8 py-3 rounded-xl font-semibold card-transition cursor-pointer ${
                        allAnswered
                          ? "bg-accent text-white hover:bg-accent-light shadow-lg shadow-accent-glow"
                          : "bg-dark-700 text-text-secondary cursor-not-allowed"
                      }`}
                    >
                      提交答案
                    </button>
                  ) : (
                    <div className="bg-dark-800 border border-dark-600 rounded-2xl px-6 py-4 text-center">
                      <p className="text-text-secondary text-sm mb-1">得分</p>
                      <p className="text-3xl font-bold gradient-text">
                        {quizScore.correct} / {quizScore.total}
                      </p>
                      <p className="text-text-secondary text-xs mt-1">
                        正确率 {Math.round((quizScore.correct / quizScore.total) * 100)}%
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Vocab + Phrases + Bilingual (only after quiz submitted, or immediately if no questions) */}
            {(quizSubmitted || questions.length === 0) && (
              <>
                {item.sentencesCn && (
                  <BilingualSection sentences={sentences} translations={item.sentencesCn} />
                )}
                <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5">
                  <h3 className="text-white font-semibold mb-3">核心词汇</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {item.vocab.map((v) => (
                      <div key={v.word} className="bg-dark-700 rounded-lg px-3 py-2">
                        <p className="text-white text-sm font-medium">{v.word}</p>
                        <p className="text-text-secondary text-xs">{v.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5">
                  <h3 className="text-white font-semibold mb-3">重要短语</h3>
                  <div className="space-y-2">
                    {item.phrases.map((p) => (
                      <div key={p.phrase} className="bg-dark-700 rounded-lg px-3 py-2">
                        <p className="text-white text-sm font-medium">{p.phrase}</p>
                        <p className="text-text-secondary text-xs">{p.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
