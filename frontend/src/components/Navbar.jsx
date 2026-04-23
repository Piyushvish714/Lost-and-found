import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, LogOut } from 'lucide-react';

export default function Navbar({ isAuthenticated, setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0b0f19]/70 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-tr from-fuchsia-600 to-cyan-500 p-2.5 rounded-xl shadow-lg shadow-fuchsia-500/20 group-hover:shadow-fuchsia-500/40 transition-all duration-300 transform group-hover:rotate-12 group-hover:scale-110">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-tighter">
            Lost<span className="text-fuchsia-500">&</span>Found
          </span>
        </Link>
        
        {isAuthenticated && (
          <div className="flex items-center gap-4">
            <button onClick={handleLogout} className="px-6 py-2.5 rounded-xl bg-slate-800/80 hover:bg-rose-500/15 text-slate-300 hover:text-rose-400 border border-slate-700/50 hover:border-rose-500/40 transition-all duration-300 flex items-center gap-2 font-bold transform active:scale-95 group shadow-lg">
              <LogOut className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
