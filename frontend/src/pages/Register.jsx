import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/auth/register', { username, email, password, role: 'member' })
      .then((res) => {
        alert(res.data.message);
        navigate('/login');
      })
      .catch((err) => alert(err.response?.data?.message || "Registration Error ❌"));
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex justify-center items-center p-4 text-white">
      <div className="bg-neutral-900 border border-neutral-800 w-full max-w-sm rounded p-8 shadow-2xl">
        <h2 className="text-xl font-black text-center uppercase tracking-wider mb-6">Create Account</h2>
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1">Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full bg-neutral-950 border border-neutral-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-red-600" placeholder="Oshan" />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-neutral-950 border border-neutral-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-red-600" placeholder="oshan@gmail.com" />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-neutral-400 uppercase mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-neutral-950 border border-neutral-800 rounded p-2.5 text-xs text-white focus:outline-none focus:border-red-600" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-xs font-bold uppercase rounded transition-all">Register</button>
        </form>
        <p className="text-xs text-neutral-500 text-center mt-6">Already have an account? <span onClick={() => navigate('/login')} className="text-red-500 cursor-pointer hover:underline">Sign In</span></p>
      </div>
    </div>
  );
}

export default Register;