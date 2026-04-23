import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, AtSign, LockKeyhole, User } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/register`, { name, email, password });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[75vh]">
      <div className="glass-card w-full max-w-md p-10 relative group border-t-cyan-500/30">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-fuchsia-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 -z-10"></div>
        <div className="text-center mb-10">
          <div className="bg-slate-800 p-4 rounded-2xl inline-block mb-6 shadow-xl border border-slate-700/50 transform group-hover:-translate-y-2 group-hover:shadow-cyan-500/20 transition-all duration-300">
            <UserPlus className="w-8 h-8 text-cyan-400" />
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight mb-2 drop-shadow-md">Join Us</h2>
          <p className="text-slate-400 font-medium tracking-wide">Create your Lost & Found account</p>
        </div>

        {error && (
          <div className="bg-rose-500/10 text-rose-400 p-4 rounded-2xl text-sm mb-6 text-center border border-rose-500/20 font-semibold flex items-center justify-center gap-2 animate-fade-in shadow-inner">
             {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-5">
           <div className="relative group/input">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User className="w-5 h-5 text-slate-500 group-focus-within/input:text-cyan-400 transition-colors" />
            </div>
            <input 
              type="text" 
              className="input-field pl-12" 
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>
          <div className="relative group/input">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <AtSign className="w-5 h-5 text-slate-500 group-focus-within/input:text-cyan-400 transition-colors" />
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
              <LockKeyhole className="w-5 h-5 text-slate-500 group-focus-within/input:text-cyan-400 transition-colors" />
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
            {isLoading ? 'Creating...' : 'Create Account'}
            {!isLoading && <UserPlus className="w-5 h-5 ml-1" />}
          </button>
        </form>
        
        <p className="mt-10 text-center text-slate-400 font-medium text-sm bg-slate-900/40 py-3 rounded-xl border border-slate-700/30">
          Already have an account? <Link to="/login" className="text-fuchsia-400 hover:text-fuchsia-300 hover:underline transition-colors ml-1 font-bold tracking-wide">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
