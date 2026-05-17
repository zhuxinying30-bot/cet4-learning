export default function Navbar({ currentPage, onNavigate, user, onLogout }) {
  const links = [
    { id: "home", label: "首页", icon: "🏠" },
    { id: "learn", label: "单词学习", icon: "📖" },
    { id: "spell", label: "拼写", icon: "✏️" },
    { id: "listening", label: "听力", icon: "🎧" },
    { id: "reading", label: "阅读", icon: "📄" },
    { id: "exam", label: "模考", icon: "📝" },
    { id: "grammar", label: "语法", icon: "📐" },
    { id: "review", label: "复习", icon: "🔄" },
    { id: "wrong", label: "错词本", icon: "📌" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-lg border-b border-dark-600">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <span className="text-2xl">🎓</span>
          <span className="text-xl font-bold gradient-text">CET4 Learn</span>
        </button>

        <div className="flex gap-1 items-center">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium card-transition cursor-pointer ${
                currentPage === link.id
                  ? "bg-accent text-white shadow-lg shadow-accent-glow"
                  : "text-text-secondary hover:text-text-primary hover:bg-dark-700"
              }`}
            >
              <span className="mr-1.5">{link.icon}</span>
              {link.label}
            </button>
          ))}

          {user ? (
            <div className="flex items-center gap-2 ml-2">
              <button
                onClick={() => onNavigate("admin-vocab")}
                className="px-2 py-1.5 rounded-lg text-xs text-text-secondary hover:text-accent-light hover:bg-dark-700 card-transition cursor-pointer"
                title="词汇库管理"
              >
                ⚙️
              </button>
              <button
                onClick={() => onNavigate("profile")}
                className={`px-3 py-1.5 rounded-lg text-xs card-transition cursor-pointer ${
                  currentPage === "profile"
                    ? "bg-accent text-white"
                    : "text-text-secondary hover:text-text-primary hover:bg-dark-700"
                }`}
              >
                👤 {user.name}
              </button>
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-lg text-xs text-text-secondary hover:text-red-400 hover:bg-dark-700 card-transition cursor-pointer"
              >
                退出
              </button>
            </div>
          ) : (
            <button
              onClick={() => onNavigate("login")}
              className={`px-4 py-2 rounded-lg text-sm font-medium card-transition cursor-pointer ${
                currentPage === "login"
                  ? "bg-accent text-white shadow-lg shadow-accent-glow"
                  : "text-text-secondary hover:text-text-primary hover:bg-dark-700"
              }`}
            >
              <span className="mr-1.5">👤</span>
              登录
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
