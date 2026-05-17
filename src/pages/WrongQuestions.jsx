import { useState, useEffect } from "react";
import { getWrongQuestions } from "../lib/stats";
import { getReadingQuestionById } from "../data/reading";
import grammarData from "../data/grammar";
import words from "../data/words";

const TABS = [
  { key: "reading", label: "阅读理解", icon: "📄" },
  { key: "grammar", label: "语法分析", icon: "📐" },
  { key: "exam", label: "模拟考试", icon: "📝" },
];

function getGrammarById(id) {
  return grammarData.find((g) => g.id === id);
}

function getWordById(id) {
  return words.find((w) => w.id === id);
}

// Resolve question metadata from ID across all sources
function resolveQuestion(section, qid) {
  // Reading section or exam reading questions
  if (section === "reading" || qid.startsWith("exam-r-")) {
    const realQid = section === "reading" ? qid : qid.replace("exam-r-", "");
    const result = getReadingQuestionById(realQid);
    if (result) {
      return {
        type: "reading",
        title: result.passage.title,
        question: result.question.question,
        answer: result.question.options[result.question.answer],
        passageId: result.passage.id,
        questionId: result.question.id,
      };
    }
  }

  // Exam vocab questions
  if (qid.startsWith("exam-v-")) {
    const wordId = parseInt(qid.replace("exam-v-", ""));
    const word = getWordById(wordId);
    if (word) {
      return {
        type: "vocab",
        title: "词汇选择",
        question: `"${word.word}" 的中文意思是？`,
        answer: word.meaning,
        wordId: word.id,
      };
    }
  }

  // Exam grammar questions or standalone grammar
  if (section === "grammar" || qid.startsWith("exam-g-")) {
    const gid = parseInt(qid.startsWith("exam-g-") ? qid.replace("exam-g-", "") : qid);
    const grammar = getGrammarById(gid);
    if (grammar) {
      return {
        type: "grammar",
        title: "语法判断 · " + grammar.difficulty,
        question: grammar.sentence,
        answer: grammar.structure,
        grammarId: grammar.id,
      };
    }
  }

  return { type: "unknown", title: "未知题目", question: qid, answer: "" };
}

export default function WrongQuestions({ user, onNavigate }) {
  const [tab, setTab] = useState("reading");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) { setQuestions([]); return; }
    setLoading(true);

    if (tab === "grammar") {
      // Grammar records come from exam section with exam-g- prefix
      getWrongQuestions(user.id, "exam").then((data) => {
        setQuestions(data.filter((r) => r.question_id.startsWith("exam-g-")));
        setLoading(false);
      });
    } else {
      getWrongQuestions(user.id, tab).then((data) => {
        setQuestions(data);
        setLoading(false);
      });
    }
  }, [tab, user]);

  const handleRePractice = (section, qid, meta) => {
    if (section === "reading" || (section === "exam" && qid.startsWith("exam-r-"))) {
      const pq = getReadingQuestionById(qid.startsWith("exam-r-") ? qid.replace("exam-r-", "") : qid);
      if (pq) {
        onNavigate("reading", { passageId: pq.passage.id, questionId: pq.question.id });
        return;
      }
    }
    if (section === "grammar" || qid.startsWith("exam-g-")) {
      const gid = qid.startsWith("exam-g-") ? parseInt(qid.replace("exam-g-", "")) : parseInt(qid);
      onNavigate("grammar", { grammarId: gid });
      return;
    }
    // Fallback: just navigate to the module
    onNavigate(section === "exam" ? "exam" : section);
  };

  if (!user) {
    return (
      <div className="min-h-screen pt-20 px-4 pb-8 flex items-center justify-center">
        <div className="text-center animate-fade-in-up">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-white mb-2">请先登录</h1>
          <p className="text-text-secondary">登录后可查看错题记录</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-white text-center mb-6">错题重练</h1>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-6">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium card-transition cursor-pointer ${
                tab === t.key
                  ? "bg-accent text-white shadow-lg"
                  : "bg-dark-800 border border-dark-600 text-text-secondary hover:border-accent/30"
              }`}
            >
              <span className="mr-1.5">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-4 animate-pulse">⏳</div>
            <p className="text-text-secondary">加载错题记录...</p>
          </div>
        ) : questions.length === 0 ? (
          <div className="text-center py-16 animate-fade-in-up">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-xl font-bold text-white mb-2">暂无错题</h2>
            <p className="text-text-secondary text-sm">
              {tab === "reading" && "阅读理解中的错题将出现在这里"}
              {tab === "grammar" && "模考中的语法错题将出现在这里"}
              {tab === "exam" && "模拟考试中的错题将出现在这里"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {questions.map((r) => {
              const meta = resolveQuestion(
                tab === "grammar" ? "exam" : tab,
                r.question_id
              );
              return (
                <div
                  key={r.question_id}
                  className="bg-dark-800 border border-dark-600 rounded-2xl p-4 animate-fade-in-up"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-text-secondary mb-1">
                        {meta.title}
                      </p>
                      <p className="text-white text-sm leading-relaxed line-clamp-2">
                        {meta.question}
                      </p>
                      <p className="text-green-400 text-xs mt-1.5">
                        ✓ {meta.answer}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRePractice(
                        tab === "grammar" ? "exam" : tab,
                        r.question_id,
                        meta
                      )}
                      className="shrink-0 px-4 py-2 rounded-lg bg-accent hover:bg-accent-light
                                 text-white text-sm font-medium card-transition cursor-pointer"
                    >
                      重练
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
