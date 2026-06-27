import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLang, setSelectedLang] = useState('All');
  const navigate = useNavigate();

  // User කෙනෙක් ලොග් වෙලාද ඉන්නේ කියලා බලනවා (Navbar එක වෙනස් කරන්න)
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    axios.get('http://localhost:5000/api/movies')
      .then((res) => setMovies(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Filter Logic (Search + Genre + Language)
  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre);
    const matchesLang = selectedLang === 'All' || movie.language === selectedLang;
    return matchesSearch && matchesGenre && matchesLang;
  });

  const allGenres = ['All', ...new Set(movies.flatMap(m => m.genre))];
  const allLanguages = ['All', 'Sinhala', 'English', 'Tamil', 'Hindi'];

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-red-600">
      
      {/* 1. SINHALASUB STYLE NAVBAR */}
      <nav className="bg-neutral-900 border-b border-neutral-800 px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-xl">
        <div className="flex items-center gap-6">
          <h1 className="text-2xl font-black text-red-600 tracking-tighter uppercase cursor-pointer flex items-center gap-1" onClick={() => navigate('/')}>
            සිංහල<span className="text-white bg-red-600 px-1.5 py-0.5 rounded text-sm font-bold">SUB</span>
          </h1>
          <div className="hidden lg:flex gap-5 text-xs font-bold uppercase tracking-wider text-neutral-400">
            <span className="text-white cursor-pointer">Homepage</span>
            <span className="hover:text-white cursor-pointer transition">Movie Language</span>
            <span className="hover:text-white cursor-pointer transition">TV Shows</span>
            <span className="hover:text-white cursor-pointer transition">Genres</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-xs text-neutral-300 font-medium bg-neutral-800 px-3 py-1.5 rounded border border-neutral-700">👋 {user.username} ({user.role})</span>
              {user.role === 'admin' && (
                <button onClick={() => navigate('/dashboard')} className="text-xs bg-blue-600 hover:bg-blue-700 font-bold px-3 py-1.5 rounded transition">Dashboard</button>
              )}
              <button onClick={handleLogout} className="text-xs bg-neutral-800 hover:bg-neutral-700 font-bold px-3 py-1.5 rounded transition">Logout</button>
            </div>
          ) : (
            <button onClick={() => navigate('/login')} className="bg-red-600 hover:bg-red-700 text-xs font-bold uppercase tracking-wider px-5 py-2 rounded shadow-lg shadow-red-600/20 transition">
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* 2. HERO SLIDER BANNER (Sinhalasub style Under Your Bed banner) */}
      <div className="relative w-full h-[60vh] flex items-end p-6 md:p-12 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to top, #0a0a0a, transparent), url('https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200')` }}>
        <div className="max-w-3xl z-10 space-y-3">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase drop-shadow-md">Interstellar</h2>
          <div className="flex items-center gap-3 text-xs font-bold text-neutral-300">
            <span className="bg-white text-black px-2 py-0.5 rounded-sm font-black">WEB-DL</span>
            <span className="border border-neutral-600 px-2 py-0.5 rounded-sm text-yellow-500">⭐ IMDb: 8.6</span>
            <span>2014</span>
            <span className="text-red-500">Sci-Fi, Adventure</span>
          </div>
          <p className="text-neutral-400 text-xs md:text-sm max-w-xl leading-relaxed line-clamp-3">
            පෘථිවියේ අවසානය ළඟාවෙද්දී, මිනිස් සංහතිය බේරාගැනීම සඳහා විශ්වයේ කළු කුහරයක් (Wormhole) හරහා යන ගවේෂකයින් පිරිසකගේ අතිශය සංවේදී සහ විද්‍යාත්මක අද්භූත චාරිකාව...
          </p>
          <div className="flex gap-2 pt-2">
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase px-5 py-3 rounded flex items-center gap-2 transition">
              ▶ Watch
            </button>
            <button className="bg-neutral-800/80 hover:bg-neutral-700 text-white font-bold text-xs uppercase px-4 py-3 rounded transition">
              + My List
            </button>
          </div>
        </div>
      </div>

      {/* 3. ADVANCED SEARCH & FILTERS */}
      <div className="p-6 bg-neutral-900/50 border-b border-neutral-900 space-y-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <input 
              type="text" 
              placeholder="ෆිල්ම් එකේ නම ගහලා Search කරන්න..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white pl-4 pr-10 py-3 rounded focus:outline-none focus:border-red-600 transition"
            />
            <span className="absolute right-3 top-3 text-neutral-500 text-sm">🔍</span>
          </div>

          {/* Language Tabs */}
          <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {allLanguages.map(lang => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`text-[11px] font-bold px-3 py-1.5 rounded transition ${selectedLang === lang ? 'bg-red-600 text-white' : 'bg-neutral-950 text-neutral-400 hover:text-white'}`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Genre Tags Row */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {allGenres.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`text-[10px] font-bold px-3 py-1 rounded-full border ${selectedGenre === genre ? 'bg-white text-black border-white' : 'bg-transparent border-neutral-800 text-neutral-400 hover:text-white'}`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* 4. SINHALASUB PREMIUM MOVIE GRID */}
      <main className="p-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-6 flex items-center gap-2">
          <span className="w-1 h-4 bg-red-600 inline-block"></span> Latest Uploaded Movies
        </h3>

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredMovies.map((movie) => (
              <div key={movie._id} className="bg-neutral-900 rounded border border-neutral-900 overflow-hidden hover:border-neutral-700 transition duration-300 relative group flex flex-col justify-between">
                
                {/* Image wrap with Badges */}
                <div className="relative h-64 overflow-hidden">
                  <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  
                  {/* Top Badges */}
                  <span className="absolute top-2 left-2 bg-black/80 backdrop-blur text-[9px] font-black px-1.5 py-0.5 rounded text-white border border-neutral-700">{movie.quality}</span>
                  <span className="absolute top-2 right-2 bg-neutral-950/90 text-[9px] font-black px-1.5 py-0.5 rounded text-yellow-500 border border-neutral-800">⭐ {movie.rating}</span>

                  {/* Bottom Language Badge */}
                  <span className="absolute bottom-2 left-2 bg-red-600 text-[8px] font-black uppercase px-1.5 py-0.5 rounded text-white">{movie.language}</span>
                </div>

                {/* Movie Details wrapped neatly */}
                <div className="p-3 space-y-1 bg-neutral-900">
                  <h4 className="font-bold text-xs text-neutral-200 line-clamp-1 group-hover:text-red-500 transition">{movie.title}</h4>
                  <div className="flex justify-between items-center text-[10px] text-neutral-500 font-medium">
                    <span>{movie.releaseYear}</span>
                    <span className="line-clamp-1 max-w-[70px] text-right">{movie.genre[0]}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <p className="text-center py-16 text-xs text-neutral-500">චිත්‍රපට කිසිවක් හමුනොවුනි. 🎬</p>
        )}
      </main>

    </div>
  );
}

export default Home;