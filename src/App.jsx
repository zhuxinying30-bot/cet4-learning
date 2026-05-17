import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import WordLearning from "./pages/WordLearning";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Spelling from "./pages/Spelling";
import WrongBook from "./pages/WrongBook";
import Listening from "./pages/Listening";
import Grammar from "./pages/Grammar";
import Reading from "./pages/Reading";
import Exam from "./pages/Exam";
import Review from "./pages/Review";
import WrongQuestions from "./pages/WrongQuestions";
import AdminVocabulary from "./pages/AdminVocabulary";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [navData, setNavData] = useState(null);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const setUserFromSession = (session) => {
      const u = session?.user;
      if (u) setUser({ id: u.id, email: u.email, name: u.user_metadata?.name || u.email?.split("@")[0] });
      else setUser(null);
    };

    supabase.auth.getSession().then(({ data }) => {
      setUserFromSession(data.session);
      setReady(true);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserFromSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleNavigate = (page, data) => {
    setNavData(data || null);
    setCurrentPage(page);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage("home");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "learn":
        return <WordLearning user={user} />;
      case "profile":
        return user ? <Profile user={user} /> : <Login onLogin={handleLogin} />;
      case "spell":
        return <Spelling user={user} />;
      case "listening":
        return <Listening user={user} />;
      case "grammar":
        return <Grammar initialId={navData?.grammarId} />;
      case "reading":
        return <Reading user={user} passageId={navData?.passageId} questionId={navData?.questionId} />;
      case "exam":
        return <Exam user={user} />;
      case "review":
        return <Review user={user} />;
      case "wrong":
        return user ? <WrongBook user={user} /> : <Login onLogin={handleLogin} />;
      case "wrong-questions":
        return user ? <WrongQuestions user={user} onNavigate={handleNavigate} /> : <Login onLogin={handleLogin} />;
      case "admin-vocab":
        return <AdminVocabulary user={user} />;
      case "login":
        return user ? <Home onNavigate={handleNavigate} user={user} /> : <Login onLogin={handleLogin} />;
      default:
        return <Home onNavigate={handleNavigate} user={user} />;
    }
  };

  if (!ready) return <div className="min-h-screen bg-dark-900" />;

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} user={user} onLogout={handleLogout} />
      {renderPage()}
    </div>
  );
}
