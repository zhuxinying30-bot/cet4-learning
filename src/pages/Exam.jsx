import { useState, useRef, useEffect } from "react";
import { recordExercise } from "../lib/stats";
import words from "../data/words";
import { getReadingByCategory } from "../data/reading";
import grammarData from "../data/grammar";

const EXAM_TIME = 15 * 60;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function shuffleOptions(questions) {
  return questions.map((q) => {
    const indexed = q.options.map((text, i) => ({ text, originalIdx: i }));
    const shuffled = shuffle(indexed);
    return {
      ...q,
      options: shuffled.map((item) => item.text),
      answer: shuffled.findIndex((item) => item.originalIdx === q.answer),
    };
  });
}

function generateVocabQuestions() {
  const selected = shuffle(words).slice(0, 10);
  return selected.map((w) => {
    const wrongPool = words.filter((x) => x.id !== w.id);
    const wrongOptions = shuffle(wrongPool).slice(0, 3).map((x) => x.meaning);
    const options = shuffle([...wrongOptions, w.meaning]);
    const answer = options.indexOf(w.meaning);
    return {
      id: `exam-v-${w.id}`,
      type: "vocab",
      question: `"${w.word}" 的中文意思是？`,
      options,
      answer,
      word: w,
    };
  });
}

function generateReadingQuestions() {
  const passage = getReadingByCategory("careful");
  return {
    passage,
    questions: shuffleOptions(
      passage.questions.map((q) => ({
        ...q,
        id: `exam-r-${q.id}`,
        type: "reading",
      }))
    ),
  };
}

function generateGrammarQuestions() {
  const selected = shuffle(grammarData).slice(0, 3);
  return selected.map((g) => {
    const allStructures = [
      "主句 + 定语从句",
      "主语从句 + 表语从句",
      "让步状语从句 + 主句",
      "强调句型",
      "宾语从句 + 原因状语从句",
      "主语从句 + 定语从句",
      "并列复合句",
      "时间状语从句 + 主句",
    ];
    const wrongPool = allStructures.filter((s) => s !== g.structure);
    const wrongOptions = shuffle(wrongPool).slice(0, 3);
    const options = shuffle([...wrongOptions, g.structure]);
    const answer = options.indexOf(g.structure);
    return {
      id: `exam-g-${g.id}`,
      type: "grammar",
      question: `以下句子的语法结构是？\n\n"${g.sentence}"`,
      options,
      answer,
    };
  });
}

function generateExam() {
  const vocabQuestions = generateVocabQuestions();
  const { passage, questions: readingQuestions } = generateReadingQuestions();
  const grammarQuestions = generateGrammarQuestions();

  return {
    vocabQuestions,
    readingPassage: passage,
    readingQuestions,
    grammarQuestions,
    allQuestions: [...vocabQuestions, ...grammarQuestions],
  };
}

export default function Exam({ user }) {
  const [phase, setPhase] = useState("ready"); // ready | started | submitted
  const [exam, setExam] = useState(null);
  const [selected, setSelected] = useState({});
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME);
  const [score, setScore] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const startExam = () => {
    const e = generateExam();
    setExam(e);
    setSelected({});
    setPhase("started");
    setTimeLeft(EXAM_TIME);
    setScore(null);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (timeLeft === 0 && phase === "started") {
      handleSubmit();
    }
  }, [timeLeft]);

  const handleSelect = (qId, optIdx) => {
    setSelected((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmit = async () => {
    clearInterval(timerRef.current);
    setPhase("submitted");

    const allQ = exam.allQuestions;
    let vocabCorrect = 0;
    let grammarCorrect = 0;
    let readingCorrect = 0;

    allQ.forEach((q) => {
      const isCorrect = selected[q.id] === q.answer;
      if (isCorrect) {
        if (q.type === "vocab") vocabCorrect++;
        else if (q.type === "grammar") grammarCorrect++;
      }
    });

    exam.readingQuestions.forEach((q) => {
      if (selected[q.id] === q.answer) readingCorrect++;
    });

    const totalCorrect = vocabCorrect + grammarCorrect + readingCorrect;
    const totalQuestions = allQ.length + exam.readingQuestions.length;
    setScore({
      vocab: { correct: vocabCorrect, total: exam.vocabQuestions.length },
      reading: { correct: readingCorrect, total: exam.readingQuestions.length },
      grammar: { correct: grammarCorrect, total: exam.grammarQuestions.length },
      totalCorrect,
      totalQuestions,
    });

    if (user) {
      for (const q of [...allQ, ...exam.readingQuestions]) {
        const isCorrect = selected[q.id] === q.answer;
        await recordExercise(user.id, "exam", q.id, isCorrect);
      }
    }
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  if (phase === "ready") {
    return (
      <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
        <div className="max-w-lg mx-auto text-center animate-fade-in-up">
          <div className="text-6xl mb-6">📝</div>
          <h1 className="text-3xl font-bold text-white mb-4">模拟考试</h1>
          <p className="text-text-secondary mb-8 leading-relaxed">
            本模拟考试包含三个部分：
            <br />
            <span className="text-accent-light">词汇选择</span> 10题 ·
            <span className="text-accent-light"> 阅读理解</span> 4题 ·
            <span className="text-accent-light"> 语法判断</span> 3题
            <br />
            <br />
            考试时间：<span className="text-white font-semibold">15分钟</span>
            <br />
            时间到将自动交卷
          </p>
          <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-6 text-left text-sm text-text-secondary space-y-2">
            <p className="text-white font-medium mb-2">考试须知：</p>
            <p>• 每题只有一个正确答案</p>
            <p>• 点击选项即可作答，可随时修改</p>
            <p>• 阅读部分请仔细阅读文章后作答</p>
            <p>• 交卷后将显示各模块得分和正确率</p>
          </div>
          <button
            onClick={startExam}
            className="px-8 py-4 rounded-2xl bg-accent text-white font-semibold text-lg
                       hover:bg-accent-light card-transition shadow-lg shadow-accent-glow cursor-pointer"
          >
            开始考试
          </button>
        </div>
      </div>
    );
  }

  if (!exam) return null;

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-3xl mx-auto">
        {/* Timer bar */}
        <div className="sticky top-16 z-40 bg-dark-900/90 backdrop-blur-sm pb-4 mb-4">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-xl font-bold text-white">📝 模拟考试</h1>
            <div className={`font-mono text-lg font-bold ${timeLeft < 60 ? "text-red-400 animate-pulse" : "text-accent-light"}`}>
              {formatTime(timeLeft)}
            </div>
          </div>
          <div className="w-full h-1.5 bg-dark-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                timeLeft < 60 ? "bg-red-500" : "bg-accent"
              }`}
              style={{ width: `${(timeLeft / EXAM_TIME) * 100}%` }}
            />
          </div>
        </div>

        {/* Section A: Vocabulary */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-accent text-white text-xs flex items-center justify-center">A</span>
            词汇选择 ({exam.vocabQuestions.length}题)
          </h2>
          <div className="space-y-3">
            {exam.vocabQuestions.map((q, qi) => (
              <div
                key={q.id}
                className={`bg-dark-800 border rounded-xl p-4 ${
                  phase === "submitted"
                    ? selected[q.id] === q.answer
                      ? "border-green-500/50"
                      : "border-red-500/50"
                    : "border-dark-600"
                }`}
              >
                <p className="text-white text-sm font-medium mb-2">
                  {qi + 1}. {q.question}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => {
                    let cls = "border-dark-600 text-text-secondary hover:border-accent/30";
                    if (phase === "submitted") {
                      if (oi === q.answer) cls = "border-green-500 bg-green-500/10 text-green-400";
                      else if (selected[q.id] === oi) cls = "border-red-500 bg-red-500/10 text-red-400";
                    } else if (selected[q.id] === oi) {
                      cls = "border-accent bg-accent/10 text-white";
                    }
                    return (
                      <button
                        key={oi}
                        onClick={() => handleSelect(q.id, oi)}
                        disabled={phase === "submitted"}
                        className={`px-3 py-2 rounded-lg border text-xs card-transition cursor-pointer text-left ${cls}`}
                      >
                        <span className="font-mono mr-1 opacity-60">{String.fromCharCode(65 + oi)}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {phase === "submitted" && q.word && (
                  <p className="mt-2 text-xs text-text-secondary bg-dark-700/50 rounded-lg px-3 py-2 leading-relaxed">
                    💡 {q.word.word} {q.word.phonetic} — {q.word.meaning}<br/>
                    <span className="italic">"{q.word.example}"</span> — {q.word.exampleCn}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section B: Reading */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-accent text-white text-xs flex items-center justify-center">B</span>
            阅读理解 ({exam.readingQuestions.length}题)
          </h2>
          <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-4">
            <h3 className="text-white font-semibold mb-3">{exam.readingPassage.title}</h3>
            <p className="text-text-secondary text-sm leading-7 whitespace-pre-line">{exam.readingPassage.passage}</p>
          </div>
          <div className="space-y-3">
            {exam.readingQuestions.map((q, qi) => (
              <div
                key={q.id}
                className={`bg-dark-800 border rounded-xl p-4 ${
                  phase === "submitted"
                    ? selected[q.id] === q.answer
                      ? "border-green-500/50"
                      : "border-red-500/50"
                    : "border-dark-600"
                }`}
              >
                <p className="text-white text-sm font-medium mb-2">
                  {qi + 1}. {q.question}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, oi) => {
                    let cls = "border-dark-600 text-text-secondary hover:border-accent/30";
                    if (phase === "submitted") {
                      if (oi === q.answer) cls = "border-green-500 bg-green-500/10 text-green-400";
                      else if (selected[q.id] === oi) cls = "border-red-500 bg-red-500/10 text-red-400";
                    } else if (selected[q.id] === oi) {
                      cls = "border-accent bg-accent/10 text-white";
                    }
                    return (
                      <button
                        key={oi}
                        onClick={() => handleSelect(q.id, oi)}
                        disabled={phase === "submitted"}
                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs card-transition cursor-pointer ${cls}`}
                      >
                        <span className="font-mono mr-1 opacity-60">{String.fromCharCode(65 + oi)}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {phase === "submitted" && q.explanation && (
                  <p className="mt-2 text-xs text-text-secondary bg-dark-700/50 rounded-lg px-3 py-2 leading-relaxed">
                    💡 {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Section C: Grammar */}
        <div className="mb-8">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-accent text-white text-xs flex items-center justify-center">C</span>
            语法判断 ({exam.grammarQuestions.length}题)
          </h2>
          <div className="space-y-3">
            {exam.grammarQuestions.map((q, qi) => (
              <div
                key={q.id}
                className={`bg-dark-800 border rounded-xl p-4 ${
                  phase === "submitted"
                    ? selected[q.id] === q.answer
                      ? "border-green-500/50"
                      : "border-red-500/50"
                    : "border-dark-600"
                }`}
              >
                <p className="text-text-secondary text-xs leading-relaxed mb-3 italic">
                  {q.question}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => {
                    let cls = "border-dark-600 text-text-secondary hover:border-accent/30";
                    if (phase === "submitted") {
                      if (oi === q.answer) cls = "border-green-500 bg-green-500/10 text-green-400";
                      else if (selected[q.id] === oi) cls = "border-red-500 bg-red-500/10 text-red-400";
                    } else if (selected[q.id] === oi) {
                      cls = "border-accent bg-accent/10 text-white";
                    }
                    return (
                      <button
                        key={oi}
                        onClick={() => handleSelect(q.id, oi)}
                        disabled={phase === "submitted"}
                        className={`px-3 py-2 rounded-lg border text-xs card-transition cursor-pointer text-left ${cls}`}
                      >
                        <span className="font-mono mr-1 opacity-60">{String.fromCharCode(65 + oi)}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {phase === "submitted" && (
                  <p className="mt-2 text-xs text-text-secondary bg-dark-700/50 rounded-lg px-3 py-2 leading-relaxed">
                    💡 正确结构：{q.options[q.answer]} —— 该句包含{q.options[q.answer]}，理解句子结构是 CET-4 阅读的关键。
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Submit / Result */}
        <div className="flex justify-center pb-8">
          {phase === "started" ? (
            <button
              onClick={handleSubmit}
              className="px-8 py-3 rounded-xl bg-accent text-white font-semibold
                         hover:bg-accent-light card-transition shadow-lg shadow-accent-glow cursor-pointer"
            >
              交卷
            </button>
          ) : score && (
            <div className="w-full max-w-md animate-fade-in-up">
              <div className="bg-dark-800 border border-accent/30 rounded-2xl p-6 text-center">
                <h2 className="text-xl font-bold text-white mb-4">考试结果</h2>
                <p className="text-4xl font-bold gradient-text mb-2">
                  {score.totalCorrect} / {score.totalQuestions}
                </p>
                <p className="text-text-secondary text-sm mb-6">
                  正确率 {Math.round((score.totalCorrect / score.totalQuestions) * 100)}%
                </p>
                <div className="space-y-2 text-left">
                  {[
                    { label: "词汇选择", ...score.vocab },
                    { label: "阅读理解", ...score.reading },
                    { label: "语法判断", ...score.grammar },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center justify-between bg-dark-700 rounded-lg px-4 py-2.5">
                      <span className="text-text-secondary text-sm">{s.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white font-semibold text-sm">{s.correct}/{s.total}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          s.correct / s.total >= 0.7
                            ? "bg-green-500/20 text-green-400"
                            : s.correct / s.total >= 0.4
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                        }`}>
                          {Math.round((s.correct / s.total) * 100)}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setPhase("ready")}
                className="w-full mt-4 px-6 py-3 rounded-xl bg-dark-700 border border-dark-600
                           text-text-secondary hover:border-accent/50 card-transition cursor-pointer text-sm"
              >
                再来一次
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
