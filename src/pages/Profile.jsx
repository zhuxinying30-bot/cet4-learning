import { useState, useEffect } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, ResponsiveContainer, Legend,
} from "recharts";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";
import { getProfileStats } from "../lib/stats";

const MOCK = {
  totalQuestions: 86,
  totalCorrect: 62,
  overallAccuracy: 72,
  sectionStats: {
    vocabulary: { correct: 28, total: 35 },
    spelling: { correct: 22, total: 33 },
    listening: { correct: 12, total: 18 },
  },
  dailyTrend: [
    { date: "05/09", vocabulary: 80, spelling: 67, listening: 50 },
    { date: "05/10", vocabulary: 75, spelling: null, listening: 67 },
    { date: "05/11", vocabulary: 100, spelling: 60, listening: null },
    { date: "05/12", vocabulary: 67, spelling: 75, listening: 50 },
    { date: "05/13", vocabulary: 83, spelling: 71, listening: 100 },
    { date: "05/14", vocabulary: 100, spelling: 80, listening: 67 },
    { date: "05/15", vocabulary: 86, spelling: 67, listening: null },
  ],
  vocabMastered: 128,
  streakDays: 12,
  wrongWords: 24,
};

const COLORS = { vocabulary: "#6366f1", spelling: "#22c55e", listening: "#f59e0b" };

export default function Profile({ user }) {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user?.id) { setStats(MOCK); return; }
    getProfileStats(user.id)
      .then((data) => setStats(data ? data : MOCK))
      .catch(() => setStats(MOCK));
  }, [user]);

  if (!stats) return <div className="min-h-screen pt-20"><p className="text-center text-text-secondary">加载中...</p></div>;

  const sectionBars = Object.entries(stats.sectionStats || {}).map(([name, s]) => ({
    name: { vocabulary: "词汇", spelling: "拼写", listening: "听力" }[name] || name,
    正确率: Math.round((s.correct / s.total) * 100),
    错误率: Math.round(((s.total - s.correct) / s.total) * 100),
  }));

  return (
    <div className="min-h-screen pt-20 px-4 pb-8">
      <div className="max-w-3xl mx-auto">
        {/* 用户信息 */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-accent/20 rounded-full flex items-center justify-center text-3xl mb-4">
            👤
          </div>
          <h1 className="text-3xl font-bold text-white">{user?.name || "同学"}</h1>
          <p className="text-text-secondary text-sm mt-1">{user?.email || "demo@cet4.app"}</p>
        </div>

        {/* 进度卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatCard icon="🔥" label="打卡天数" value={stats.streakDays} color="orange" />
          <StatCard icon="📝" label="累计答题" value={stats.totalQuestions} color="accent" />
          <StatCard icon="✅" label="已掌握词汇" value={stats.vocabMastered} color="green" />
          <StatCard icon="📌" label="错词本" value={stats.wrongWords} color="purple" />
        </div>

        {/* 总正确率进度 */}
        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-6">
          <ProgressBar value={stats.overallAccuracy} label="综合正确率" />
        </div>

        {/* 折线图：近7天正确率趋势 */}
        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-6">
          <h3 className="text-white font-semibold mb-4">近7天正确率趋势 (%)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={stats.dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#25253e" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
              <Tooltip
                contentStyle={{ background: "#12121a", border: "1px solid #25253e", borderRadius: 8 }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend />
              {Object.entries(COLORS).map(([key, color]) => (
                <Line key={key} type="monotone" dataKey={key} stroke={color} strokeWidth={2}
                  dot={{ fill: color, r: 4 }} connectNulls name={
                    { vocabulary: "词汇", spelling: "拼写", listening: "听力" }[key]
                  } />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 柱状图：各模块正确率 vs 错误率 */}
        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-6">
          <h3 className="text-white font-semibold mb-4">薄弱点分析</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={sectionBars}>
              <CartesianGrid strokeDasharray="3 3" stroke="#25253e" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ background: "#12121a", border: "1px solid #25253e", borderRadius: 8 }} />
              <Legend />
              <Bar dataKey="正确率" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="错误率" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
