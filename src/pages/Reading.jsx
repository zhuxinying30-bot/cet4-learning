import { useState, useEffect, useRef } from "react";
import { getReadingByCategory, getReadingById } from "../data/reading";
import { recordExercise } from "../lib/stats";

const CATEGORIES = [
  { key: "careful", label: "仔细阅读", icon: "📖", desc: "精读短文 · 4道选择题" },
  { key: "quick", label: "快速阅读", icon: "⚡", desc: "快速浏览 · 3道选择题" },
];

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

export default function Reading({ user, passageId, questionId }) {
  const [category, setCategory] = useState("careful");
  const [passage, setPassage] = useState(() => {
    const p = passageId ? getReadingById(passageId) : getReadingByCategory("careful");
    return { ...p, questions: shuffleOptions(p.questions) };
  });
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const highlightRef = useRef(null);

  useEffect(() => {
    handleNewPassage(category);
  }, [category]);

  useEffect(() => {
    if (questionId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [passage, questionId]);

  const handleNewPassage = (cat) => {
    const p = getReadingByCategory(cat);
    setPassage({ ...p, questions: shuffleOptions(p.questions) });
    setSelected({});
    setSubmitted(false);
    setScore(null);
  };

  const handleSelect = (qId, optIdx) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = async () => {
    const questions = passage.questions;
    let correctCount = 0;
    questions.forEach((q) => {
      if (selected[q.id] === q.answer) correctCount++;
    });
    setScore({ correct: correctCount, total: questions.length });
    setSubmitted(true);

    if (user) {
      for (const q of questions) {
        const isCorrect = selected[q.id] === q.answer;
        await recordExercise(user.id, "reading", q.id, isCorrect);
      }
    }
  };

  const allAnswered = passage.questions.every((q) => selected[q.id] !== undefined);

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-white">阅读理解</h1>
        </div>

        {/* Category selector */}
        <div className="flex justify-center gap-3 mb-6">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`px-5 py-3 rounded-xl text-sm font-medium card-transition cursor-pointer text-left ${
                category === c.key
                  ? "bg-accent text-white shadow-lg shadow-accent-glow"
                  : "bg-dark-800 border border-dark-600 text-text-secondary hover:border-accent/30"
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{c.icon}</span>
                <div>
                  <div className="font-semibold">{c.label}</div>
                  <div className="text-xs opacity-70">{c.desc}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Passage */}
        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-accent rounded-full" />
            {passage.title}
            <span className="text-xs text-text-secondary ml-auto px-2 py-0.5 bg-dark-700 rounded">
              {passage.difficulty}
            </span>
          </h2>
          <div className="text-text-secondary leading-8 text-justify space-y-3 whitespace-pre-line">
            {passage.passage}
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-4">
          {passage.questions.map((q, qi) => (
            <div
              key={q.id}
              ref={q.id === questionId ? highlightRef : null}
              className={`bg-dark-800 border rounded-2xl p-5 card-transition ${
                q.id === questionId && !submitted
                  ? "border-orange-500 shadow-lg shadow-orange-500/10"
                  : submitted
                  ? selected[q.id] === q.answer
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
                  if (submitted) {
                    if (oi === q.answer) {
                      btnClass = "border-green-500 bg-green-500/10 text-green-400";
                    } else if (selected[q.id] === oi && oi !== q.answer) {
                      btnClass = "border-red-500 bg-red-500/10 text-red-400";
                    }
                  } else if (selected[q.id] === oi) {
                    btnClass = "border-accent bg-accent/10 text-white";
                  }
                  return (
                    <button
                      key={oi}
                      onClick={() => handleSelect(q.id, oi)}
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
              {submitted && selected[q.id] !== q.answer && (
                <p className="mt-2 text-xs text-green-400">
                  ✓ 正确答案: {String.fromCharCode(65 + q.answer)}. {q.options[q.answer]}
                </p>
              )}
              {submitted && q.explanation && (
                <p className="mt-2 text-xs text-text-secondary leading-relaxed bg-dark-700/50 rounded-lg px-3 py-2">
                  💡 {q.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex justify-center gap-3 mt-6 mb-8">
          {!submitted ? (
            <button
              onClick={handleSubmit}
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
            <div className="text-center space-y-3">
              <div className="bg-dark-800 border border-dark-600 rounded-2xl px-6 py-4">
                <p className="text-text-secondary text-sm mb-1">得分</p>
                <p className="text-3xl font-bold gradient-text">
                  {score.correct} / {score.total}
                </p>
                <p className="text-text-secondary text-xs mt-1">
                  正确率 {Math.round((score.correct / score.total) * 100)}%
                </p>
              </div>
              <button
                onClick={() => handleNewPassage(category)}
                className="px-6 py-2.5 rounded-xl bg-dark-700 border border-dark-600 text-text-secondary hover:border-accent/50 card-transition cursor-pointer text-sm"
              >
                换一篇
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
