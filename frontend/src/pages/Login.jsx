import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/auth/login', { email, password })
      .then((res) => {
        alert(res.data.message);
        localStorage.setItem('user', JSON.stringify(res.data.user)); // Session එක Save කරනවා
        navigate('/');
      })
      .catch((err) => alert(err.response?.data?.message || "Login Error ❌"));
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex justify-center items-center p-4 text-white">
      <div className="bg-neutral-900 border border-neutral-800 w-full max-w-sm rounded p-8 shadow-2xl">
        <h2 className="text-xl font-black text-center uppercase tracking-wider mb-6">Sign In</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-neutral-950 border border-neutral-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-red-600" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-neutral-950 border border-neutral-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-red-600" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-xs font-bold uppercase rounded transition-all">Login</button>
        </form>
        <p className="text-xs text-neutral-500 text-center mt-6">New here? <span onClick={() => navigate('/register')} className="text-red-500 cursor-pointer hover:underline">Create Account</span></p>
      </div>
    </div>
  );
}

export default Login;