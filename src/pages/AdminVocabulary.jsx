import { useState, useEffect } from "react";
import { loadVocabulary, getDynamicWordCount, insertVocabularyWords } from "../lib/vocabulary";
import { getWordsByCategory } from "../data/words";

const ADMIN_EMAILS = []; // Add admin emails here if needed

export default function AdminVocabulary({ user }) {
  const [count, setCount] = useState(50);
  const [category, setCategory] = useState("high");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [stats, setStats] = useState({ staticHigh: 0, staticCore: 0, dynamic: 0 });
  const [genOutput, setGenOutput] = useState(null);

  useEffect(() => {
    loadVocabulary().then(() => {
      setStats({
        staticHigh: getWordsByCategory("high").length,
        staticCore: getWordsByCategory("core").length,
        dynamic: getDynamicWordCount(),
      });
    });
  }, []);

  const generate = async () => {
    setLoading(true);
    setMessage("生成中...");
    setGenOutput(null);
    try {
      const res = await fetch("/api/generate-words", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ count, category }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Request failed");
      }

      const data = await res.json();
      await insertVocabularyWords(data.words);

      setGenOutput({
        words: data.words.slice(0, 10).map((w) => w.word).join(", ") + " ...",
        generated: data.words.length,
        inputTokens: data.inputTokens,
        outputTokens: data.outputTokens,
      });
      setMessage(`成功生成并入库 ${data.words.length} 个单词`);
      setStats((s) => ({ ...s, dynamic: s.dynamic + data.words.length }));
    } catch (err) {
      setMessage("生成失败: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-2">词汇库管理</h1>
        <p className="text-text-secondary mb-6">通过 Claude API 批量生成 CET-4 词汇</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-dark-800 border border-amber-500/30 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-amber-400">{stats.staticHigh}</div>
            <div className="text-xs text-text-secondary mt-1">静态高频</div>
          </div>
          <div className="bg-dark-800 border border-blue-500/30 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">{stats.staticCore}</div>
            <div className="text-xs text-text-secondary mt-1">静态核心</div>
          </div>
          <div className="bg-dark-800 border border-green-500/30 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-400">{stats.dynamic}</div>
            <div className="text-xs text-text-secondary mt-1">AI 动态</div>
          </div>
        </div>

        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6 mb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm text-text-secondary block mb-1">生成数量</label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white text-sm"
              >
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
                <option value={200}>200</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-text-secondary block mb-1">分类</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 text-white text-sm"
              >
                <option value="high">高频词汇</option>
                <option value="core">核心词汇</option>
              </select>
            </div>
          </div>

          <button
            onClick={generate}
            disabled={loading}
            className="w-full py-3 bg-accent hover:bg-accent-light disabled:opacity-50 text-white font-semibold rounded-xl card-transition cursor-pointer"
          >
            {loading ? "生成中..." : "生成词汇"}
          </button>

          {message && (
            <p className={`text-sm mt-3 text-center ${message.includes("失败") ? "text-red-400" : "text-green-400"}`}>
              {message}
            </p>
          )}
        </div>

        {genOutput && (
          <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6">
            <h3 className="text-white font-semibold mb-3">最近生成</h3>
            <div className="text-sm text-text-secondary space-y-1">
              <p>生成单词: <span className="text-accent-light">{genOutput.generated}</span></p>
              <p>Input tokens: <span className="text-accent-light">{genOutput.inputTokens}</span></p>
              <p>Output tokens: <span className="text-accent-light">{genOutput.outputTokens}</span></p>
              <p className="text-xs text-text-secondary mt-2">预览: {genOutput.words}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
