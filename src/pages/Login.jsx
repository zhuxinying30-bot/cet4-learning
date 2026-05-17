import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Login({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    if (isLogin) {
      const { data, error: err } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });
      if (err) { setError(err.message); setLoading(false); return; }
      onLogin({ id: data.user.id, email: data.user.email, name: data.user.user_metadata?.name || form.email.split("@")[0] });
    } else {
      const { data, error: err } = await supabase.auth.signUp({
        email: form.email,
        password: form.password,
        options: { data: { name: form.name } },
      });
      if (err) { setError(err.message); setLoading(false); return; }
      if (data.user?.identities?.length === 0) {
        setError("该邮箱已注册");
        setLoading(false);
        return;
      }
      if (data.session) {
        onLogin({ id: data.user.id, email: data.user.email, name: form.name });
      } else {
        setMessage("注册成功！请检查邮箱确认链接（或直接尝试登录）");
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-dark-800 border border-dark-600 rounded-2xl p-8 animate-fade-in-up">
          {/* Tabs */}
          <div className="flex bg-dark-700 rounded-xl p-1 mb-8">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium card-transition cursor-pointer ${
                isLogin
                  ? "bg-accent text-white shadow-lg"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              登录
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium card-transition cursor-pointer ${
                !isLogin
                  ? "bg-accent text-white shadow-lg"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              注册
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  昵称
                </label>
                <input
                  type="text"
                  placeholder="你的昵称"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-dark-700 border border-dark-600 rounded-xl px-4 py-3
                             text-text-primary placeholder:text-text-secondary/50
                             focus:outline-none focus:border-accent card-transition"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">
                邮箱
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-dark-700 border border-dark-600 rounded-xl px-4 py-3
                           text-text-primary placeholder:text-text-secondary/50
                           focus:outline-none focus:border-accent card-transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">
                密码
              </label>
              <input
                type="password"
                placeholder="请输入密码"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-dark-700 border border-dark-600 rounded-xl px-4 py-3
                           text-text-primary placeholder:text-text-secondary/50
                           focus:outline-none focus:border-accent card-transition"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center bg-red-500/10 py-2 rounded-lg">{error}</p>
            )}
            {message && (
              <p className="text-green-400 text-sm text-center bg-green-500/10 py-2 rounded-lg">{message}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-accent hover:bg-accent-light text-white font-semibold
                         rounded-xl card-transition shadow-lg shadow-accent-glow cursor-pointer
                         disabled:opacity-50 disabled:cursor-wait"
            >
              {loading ? "处理中..." : isLogin ? "登录" : "注册"}
            </button>
          </form>

          {/* Social Login */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dark-600" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-dark-800 text-text-secondary">其他方式登录</span>
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              {[
                { icon: "📱", label: "微信" },
                { icon: "🐦", label: "微博" },
                { icon: "🔑", label: "QQ" },
              ].map((item) => (
                <button
                  key={item.label}
                  className="flex-1 py-2.5 bg-dark-700 border border-dark-600 rounded-xl
                             text-text-secondary hover:text-text-primary hover:border-accent/30
                             card-transition cursor-pointer text-sm font-medium"
                >
                  <span className="mr-1.5">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-text-secondary text-xs mt-6">
          Supabase 认证
        </p>
      </div>
    </div>
  );
}
