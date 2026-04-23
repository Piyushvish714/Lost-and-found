import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, AtSign, LockKeyhole } from 'lucide-react';

export default function Login({ setIsAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/login`, { email, password });
      localStorage.setItem('token', res.data.token);
      setIsAuthenticated(true);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[75vh]">
      <div className="glass-card w-full max-w-md p-10 relative group border-t-fuchsia-500/30">
        <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-600 to-cyan-500 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 -z-10"></div>
        
        <div className="text-center mb-10">
          <div className="bg-slate-800 p-4 rounded-2xl inline-block mb-6 shadow-xl border border-slate-700/50 transform group-hover:-translate-y-2 group-hover:shadow-fuchsia-500/20 transition-all duration-300">
            <LogIn className="w-8 h-8 text-fuchsia-400" />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight mb-2 drop-shadow-md">Welcome Back</h2>
          <p className="text-slate-400 font-medium tracking-wide">Enter your credentials to continue</p>
        </div>

        {error && (
          <div className="bg-rose-500/10 text-rose-400 p-4 rounded-2xl text-sm mb-6 text-center border border-rose-500/20 font-semibold flex items-center justify-center gap-2 animate-fade-in shadow-inner">
             {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative group/input">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within/input:text-fuchsia-400">
              <AtSign className="w-5 h-5 text-slate-500 group-focus-within/input:text-fuchsia-400 transition-colors" />
            </div>
            <input 
              type="email" 
              className="input-field pl-12" 
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="relative group/input">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <LockKeyhole className="w-5 h-5 text-slate-500 group-focus-within/input:text-fuchsia-400 transition-colors" />
            </div>
            <input 
              type="password" 
              className="input-field pl-12" 
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          
          <button type="submit" className="btn-primary w-full mt-10" disabled={isLoading}>
            {isLoading ? 'Authenticating...' : 'Sign In Now'}
            {!isLoading && <LogIn className="w-5 h-5 ml-1" />}
          </button>
        </form>
        
        <p className="mt-10 text-center text-slate-400 font-medium text-sm bg-slate-900/40 py-3 rounded-xl border border-slate-700/30">
          New to the platform? <Link to="/register" className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors ml-1 font-bold tracking-wide">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
