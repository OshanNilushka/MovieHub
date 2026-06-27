import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [movies, setMovies] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Admin ද කියලා check කරනවා ආරක්ෂාවට
    const storedUser = localStorage.getItem('user');
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;

    if (!parsedUser || parsedUser.role !== 'admin') {
      navigate('/');
      return;
    }

    setUser(parsedUser);

    // Database එකේ තියෙන Movies ටික Dashboard එකට ගන්නවා Manage කරන්න
    axios.get('http://localhost:5000/api/movies')
      .then((res) => setMovies(res.data))
      .catch((err) => console.error(err));
  }, [navigate]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6 pt-24 max-w-7xl mx-auto">
      
      {/* Dashboard Top Row */}
      <div className="flex justify-between items-center mb-8 border-b border-neutral-900 pb-5">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-wider text-neutral-100">Admin Dashboard</h2>
          <p className="text-xs text-neutral-500 font-medium mt-1">Manage your website catalog and content uploads.</p>
        </div>
        <button 
          onClick={() => alert("Add Movie Modal/Page handle locally")} 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded shadow-lg shadow-blue-600/10 transition"
        >
          + Add New Movie
        </button>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-neutral-900 border border-neutral-900/60 p-5 rounded-lg">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Total Movies</span>
          <h3 className="text-3xl font-black text-white mt-1">{movies.length}</h3>
        </div>
        <div className="bg-neutral-900 border border-neutral-900/60 p-5 rounded-lg">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">System Status</span>
          <h3 className="text-3xl font-black text-green-500 mt-1">Online</h3>
        </div>
        <div className="bg-neutral-900 border border-neutral-900/60 p-5 rounded-lg">
          <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Current Admin</span>
          <h3 className="text-xl font-black text-blue-500 mt-2 truncate">👋 {user?.username}</h3>
        </div>
      </div>

      {/* Movies Management Table */}
      <div className="bg-neutral-900 border border-neutral-900/60 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-neutral-800 bg-neutral-900/50">
          <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Uploaded Content List</h4>
        </div>

        {movies.length === 0 ? (
          <p className="p-6 text-center text-xs text-neutral-500">No movies found in database.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-neutral-800 text-neutral-500 uppercase font-bold bg-neutral-950/20">
                  <th className="p-4">Poster</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Year</th>
                  <th className="p-4">Language</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {/* 🚨 මෙතන තමයි සැබෑ single mapping එකක් වෙන්නේ, content එක double/triple වෙන්න බෑ */}
                {movies.map((movie) => (
                  <tr key={movie._id} className="border-b border-neutral-800 hover:bg-neutral-900/40 transition">
                    <td className="p-4">
                      <img src={movie.posterUrl} alt="" className="w-10 h-14 object-cover rounded bg-neutral-950" />
                    </td>
                    <td className="p-4 font-bold text-neutral-200 uppercase tracking-wide">{movie.title}</td>
                    <td className="p-4 text-neutral-400">{movie.releaseYear}</td>
                    <td className="p-4"><span className="bg-red-600/10 text-red-500 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{movie.language}</span></td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button className="bg-neutral-800 hover:bg-neutral-700 font-bold text-[10px] uppercase px-3 py-1.5 rounded transition">Edit</button>
                        <button className="bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white font-bold text-[10px] uppercase px-3 py-1.5 rounded transition">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default Dashboard;