import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', description: '', posterUrl: '', trailerUrl: '', genre: '', releaseYear: '', rating: '', language: 'English', quality: 'WEB-DL' });

  // Security Check: Admin කෙනෙක් නෙවෙයි නම් හරවලා යවනවා
  const user = JSON.parse(localStorage.getItem('user'));
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      alert("Access Denied! Adminලාට විතරයි! 🛑");
      navigate('/');
    } else {
      fetchMovies();
    }
  }, []);

  const fetchMovies = () => {
    axios.get('http://localhost:5000/api/movies').then(res => setMovies(res.data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const movieData = {
      ...formData,
      adminKey: 'SuddasMovieHub2026',
      genre: formData.genre.split(',').map(g => g.trim()),
      releaseYear: parseInt(formData.releaseYear),
      rating: parseFloat(formData.rating)
    };

    axios.post('http://localhost:5000/api/movies/add', movieData)
      .then(() => {
        alert("Movie Added! 🎉");
        fetchMovies();
        setFormData({ title: '', description: '', posterUrl: '', trailerUrl: '', genre: '', releaseYear: '', rating: '', language: 'English', quality: 'WEB-DL' });
      }).catch(() => alert("Error adding movie ❌"));
  };

  const handleDelete = (id) => {
    if(window.confirm("සිරාවටම මේ ෆිල්ම් එක මකන්නද ඕනේ? 🗑️")) {
      axios.delete(`http://localhost:5000/api/movies/delete/${id}`)
        .then(() => { alert("Deleted!"); fetchMovies(); });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Add Movie Form Box */}
      <div className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl h-fit space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-sm font-black uppercase tracking-wider text-red-500">Add New Movie Panel</h2>
          <button onClick={() => navigate('/')} className="text-xs bg-neutral-800 px-2.5 py-1 rounded">Back Home</button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <input type="text" placeholder="Movie Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white" />
          <textarea placeholder="Description" rows="2" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white resize-none" />
          <input type="url" placeholder="Poster Image URL" value={formData.posterUrl} onChange={e => setFormData({...formData, posterUrl: e.target.value})} required className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white" />
          
          <div className="grid grid-cols-2 gap-2">
            <input type="number" placeholder="Release Year" value={formData.releaseYear} onChange={e => setFormData({...formData, releaseYear: e.target.value})} required className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white" />
            <input type="number" step="0.1" placeholder="IMDb Rating (e.g., 7.5)" value={formData.rating} onChange={e => setFormData({...formData, rating: e.target.value})} required className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white" />
          </div>

          <input type="text" placeholder="Genres (Comma separated)" value={formData.genre} onChange={e => setFormData({...formData, genre: e.target.value})} required className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white" />
          
          <div className="grid grid-cols-2 gap-2">
            <select value={formData.language} onChange={e => setFormData({...formData, language: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white">
              <option value="English">English</option>
              <option value="Sinhala">Sinhala</option>
              <option value="Tamil">Tamil</option>
              <option value="Hindi">Hindi</option>
            </select>
            <select value={formData.quality} onChange={e => setFormData({...formData, quality: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 p-2 rounded text-white">
              <option value="WEB-DL">WEB-DL</option>
              <option value="BluRay">BluRay</option>
              <option value="HDTV">HDTV</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-red-600 font-bold p-2.5 rounded uppercase tracking-wider text-xs">Save Movie</button>
        </form>
      </div>

      {/* Movies Control List Box */}
      <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800 p-5 rounded-xl space-y-4">
        <h2 className="text-sm font-black uppercase tracking-wider text-neutral-400">Manage Uploaded Content ({movies.length})</h2>
        <div className="space-y-2 max-h-[75vh] overflow-y-auto pr-2">
          {movies.map(m => (
            <div key={m._id} className="flex justify-between items-center bg-neutral-950 border border-neutral-800 p-3 rounded">
              <div className="flex items-center gap-3">
                <img src={m.posterUrl} className="w-10 h-12 object-cover rounded" />
                <div>
                  <h4 className="text-xs font-bold">{m.title}</h4>
                  <span className="text-[10px] text-neutral-500">{m.releaseYear} | {m.language} | ⭐ {m.rating}</span>
                </div>
              </div>
              <button onClick={() => handleDelete(m._id)} className="bg-red-950 text-red-400 hover:bg-red-900 text-[10px] font-bold px-3 py-1.5 rounded border border-red-900/50 transition">Delete</button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Dashboard;