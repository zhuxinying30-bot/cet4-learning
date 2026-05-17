import useEbbinghaus from "../hooks/useEbbinghaus";

export default function Home({ onNavigate, user }) {
  const { reviewCount } = useEbbinghaus(user);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16 pb-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Hero */}
        <div className="animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-dark-800 border border-dark-600 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-text-secondary">2025 四级备考助手</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            轻松掌握
            <br />
            <span className="gradient-text">英语四级词汇</span>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-6 leading-relaxed">
            基于艾宾浩斯遗忘曲线的科学记忆法，智能安排复习节奏
          </p>

          {/* Review Card */}
          {reviewCount > 0 ? (
            <button
              onClick={() => onNavigate("review")}
              className="inline-block bg-dark-800 border border-accent/30 rounded-2xl p-5 mb-4 glow-card cursor-pointer hover:border-accent/60 card-transition"
            >
              <p className="text-text-secondary text-sm mb-1">复习本中有待复习的单词</p>
              <p className="text-3xl font-bold text-accent-light">
                待复习 <span className="text-white">{reviewCount}</span> 个单词
              </p>
              <p className="text-text-secondary text-xs mt-1">
                完成每组学习后可随时复习 · 点击进入复习本
              </p>
            </button>
          ) : (
            <div className="inline-block bg-dark-800 border border-dark-600 rounded-2xl p-5 mb-4">
              <p className="text-text-secondary text-sm mb-1">复习本</p>
              <p className="text-2xl font-bold text-text-secondary">
                暂无待复习单词
              </p>
              <p className="text-text-secondary text-xs mt-1">
                完成每组12个单词后，错词会自动加入复习本
              </p>
            </div>
          )}

          {/* Wrong Questions entry card */}
          <button
            onClick={() => onNavigate("wrong-questions")}
            className="inline-block bg-dark-800 border border-orange-500/30 rounded-2xl p-5 mb-8 glow-card cursor-pointer hover:border-orange-500/60 card-transition"
          >
            <p className="text-text-secondary text-sm mb-1">错题重练</p>
            <p className="text-xl font-bold text-orange-400">
              阅读 · 语法 · 模考 错题回顾
            </p>
            <p className="text-text-secondary text-xs mt-1">
              针对性重练，薄弱环节逐个击破
            </p>
          </button>

          <button onClick={() => onNavigate("learn")}
            className="relative inline-flex items-center gap-2 bg-accent hover:bg-accent-light
                       text-white text-lg font-semibold px-8 py-4 rounded-2xl card-transition
                       shadow-xl shadow-accent-glow hover:shadow-2xl cursor-pointer pulse-ring">
            <span>🚀</span> 开始学习
          </button>
        </div>

        {/* Learning Path */}
        <div className="mt-16 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <h2 className="text-2xl font-bold text-white mb-8">学习路径</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 flex-wrap">
            {[
              { icon: "📖", title: "单词学习", desc: "高频 + 核心分类记忆", page: "learn" },
              { icon: "🎧", title: "听力训练", desc: "三级难度 · 逐句精听", page: "listening" },
              { icon: "📄", title: "阅读理解", desc: "仔细阅读 + 快速阅读", page: "reading" },
              { icon: "📐", title: "语法分析", desc: "长难句拆解 · 结构理解", page: "grammar" },
              { icon: "📝", title: "模拟考试", desc: "计时模考 · 综合评估", page: "exam" },
            ].map((step, i) => (
              <div key={step.title} className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate(step.page)}
                  className="bg-dark-800 border border-dark-600 rounded-2xl p-5 w-44 card-transition
                    hover:border-accent/30 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="text-3xl mb-2">{step.icon}</div>
                  <h3 className="text-white font-semibold text-sm">{step.title}</h3>
                  <p className="text-text-secondary text-xs mt-1">{step.desc}</p>
                </button>
                {i < 4 && <span className="text-text-secondary text-xl hidden md:block">→</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            { icon: "🧠", title: "艾宾浩斯记忆法", desc: "在遗忘临界点自动提醒复习，记忆效率提升300%" },
            { icon: "⚡", title: "卡片翻转学习", desc: "高频 + 核心两模式 · 不认识自动加入错词本" },
            { icon: "📊", title: "学习数据分析", desc: "正确率趋势图 · 薄弱点分析 · 连续打卡统计" },
          ].map((f) => (
            <div key={f.title} className="bg-dark-800 border border-dark-600 rounded-2xl p-6 card-transition hover:border-accent/30 hover:-translate-y-1 text-left">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-text-secondary text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 mb-8">
          {[
            { label: "核心词汇", value: "40+" },
            { label: "阅读文章", value: "5+" },
            { label: "长难句", value: "6+" },
            { label: "模拟考试", value: "17题" },
          ].map((stat) => (
            <div key={stat.label} className="bg-dark-800/50 border border-dark-600/50 rounded-xl p-4">
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
