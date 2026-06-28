import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const fromPath = location.state?.from || '/';

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/auth/login', { email, password })
      .then((res) => {
        alert(res.data.message);
        localStorage.setItem('user', JSON.stringify(res.data.user)); // Session එක Save කරනවා
        navigate(fromPath, { replace: true });
      })
      .catch((err) => alert(err.response?.data?.message || "Login Error ❌"));
  };

  return (
    <div 
      className="relative min-h-screen bg-neutral-950 flex justify-center items-center p-4 text-white bg-cover bg-center"
      style={{ 
        backgroundImage: "linear-gradient(to bottom, rgba(10, 10, 10, 0.85) 0%, rgba(10, 10, 10, 0.92) 100%), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1600')" 
      }}
    >
      {/* 🏡 Floating Back to Home Button */}
      <button 
        onClick={() => navigate('/')} 
        className="absolute top-6 left-6 flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800/80 hover:border-neutral-700 px-4 py-2.5 rounded-full backdrop-blur transition duration-300 shadow-lg cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Home
      </button>

      {/* 💳 Premium Glassmorphic Card */}
      <div className="bg-neutral-900/70 border border-neutral-800/80 w-full max-w-md rounded-2xl p-8 md:p-10 shadow-2xl backdrop-blur-xl transition duration-300">
        
        {/* Title Group */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black uppercase tracking-wider bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent inline-block">
            MovieHub
          </h2>
          <p className="text-xs text-neutral-400 mt-2 font-medium">Welcome back! Sign in to manage your watchlist</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email field */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </span>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                className="w-full bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700/80 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg pl-10 pr-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition duration-200" 
                placeholder="your@email.com" 
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-neutral-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </span>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className="w-full bg-neutral-950/60 border border-neutral-800 hover:border-neutral-700/80 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg pl-10 pr-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition duration-200" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="w-full mt-2 py-3 bg-gradient-to-r from-red-600 to-rose-600 hover:from-rose-600 hover:to-red-600 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-red-600/20 hover:shadow-red-600/30 cursor-pointer"
          >
            Sign In
          </button>
        </form>

        {/* Navigation link */}
        <p className="text-xs text-neutral-500 text-center mt-8 font-medium">
          New to MovieHub?{' '}
          <span 
            onClick={() => navigate('/register')} 
            className="text-red-500 cursor-pointer hover:text-red-400 hover:underline transition"
          >
            Create Account
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;