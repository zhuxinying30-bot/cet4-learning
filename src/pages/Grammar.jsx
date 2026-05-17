import { useState, useCallback, useEffect, useRef } from "react";
import { getRandomGrammar } from "../data/grammar";
import grammarData from "../data/grammar";

function getGrammarById(id) {
  return grammarData.find((g) => g.id === id) || grammarData[0];
}

export default function Grammar({ initialId }) {
  const [item, setItem] = useState(() =>
    initialId ? getGrammarById(initialId) : getRandomGrammar()
  );
  const [expanded, setExpanded] = useState(null);
  const cardRef = useRef(null);

  useEffect(() => {
    if (initialId && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [initialId]);

  const next = useCallback(() => {
    setItem(getRandomGrammar([item.id]));
    setExpanded(null);
  }, [item.id]);

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-white text-center mb-2">长难句分析</h1>
        <p className="text-text-secondary text-center mb-6">理解句子结构，提升阅读能力</p>

        {/* Sentence Card */}
        <div
          ref={cardRef}
          className={`bg-dark-800 border rounded-2xl p-6 mb-6 ${
            initialId ? "border-orange-500 shadow-lg shadow-orange-500/10" : "border-dark-600"
          }`}
        >
          <span className={`inline-block px-2 py-0.5 rounded text-xs mb-4 ${
            item.difficulty === "CET-6" ? "bg-purple-500/20 text-purple-400" : "bg-accent/20 text-accent-light"
          }`}>{item.difficulty}</span>
          <p className="text-xl text-white leading-relaxed mb-3">{item.sentence}</p>
          <p className="text-sm text-accent-light mb-2">结构: {item.structure}</p>
          {item.translation && (
            <p className="text-sm text-text-secondary italic border-t border-dark-600 pt-3 mt-3">
              译文：{item.translation}
            </p>
          )}
        </div>

        {/* Analysis */}
        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-6">
          <h3 className="text-white font-semibold mb-4">语法解析</h3>
          <div className="space-y-3">
            {item.analysis.map((a, i) => (
              <div key={i} className="bg-dark-700 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left card-transition hover:bg-dark-600 cursor-pointer"
                >
                  <span className="text-white text-sm font-medium">{a.label}</span>
                  <span className="text-text-secondary text-xs">{expanded === i ? "▲" : "▼"}</span>
                </button>
                {expanded === i && (
                  <div className="px-4 pb-3 animate-fade-in-up">
                    <p className="text-accent-light text-sm mb-1">{a.text}</p>
                    <p className="text-text-secondary text-xs">{a.detail}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button onClick={next}
            className="px-6 py-3 bg-accent hover:bg-accent-light text-white font-semibold
                       rounded-xl card-transition shadow-lg shadow-accent-glow cursor-pointer">
            下一句
          </button>
        </div>
      </div>
    </div>
  );
}
