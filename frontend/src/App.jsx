import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [movies, setMovies] = useState([]);

  // Backend එකෙන් Movies ටික Fetch කරන එක
  useEffect(() => {
    axios.get('http://localhost:5000/api/movies')
      .then((res) => {
        setMovies(res.data);
      })
      .catch((err) => {
        console.error("Error fetching movies:", err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-sans">
      {/* Navbar Section */}
      <nav className="bg-neutral-900 border-b border-neutral-800 px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-red-600 tracking-wider uppercase">MovieHub</h1>
        <button className="bg-red-600 hover:bg-red-700 text-sm font-semibold px-4 py-2 rounded transition-all">
          Sign In
        </button>
      </nav>

      {/* Main Content */}
      <main className="p-8">
        <h2 className="text-xl font-semibold mb-6 text-neutral-300 tracking-wide border-l-4 border-red-600 pl-3">
          Trending Movies
        </h2>

        {/* Movie Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.length > 0 ? (
            movies.map((movie) => (
              <div key={movie._id} className="bg-neutral-900 rounded-lg overflow-hidden shadow-lg border border-neutral-800 hover:scale-105 transition-transform duration-300">
                {/* Movie Poster */}
                <img 
                  src={movie.posterUrl} 
                  alt={movie.title} 
                  className="w-full h-80 object-cover"
                />
                
                {/* Movie Details */}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg line-clamp-1 text-white">{movie.title}</h3>
                    <span className="text-xs bg-neutral-800 px-2 py-1 rounded text-neutral-400 font-medium">
                      {movie.releaseYear}
                    </span>
                  </div>
                  
                  {/* Genres */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {movie.genre.map((g, index) => (
                      <span key={index} className="text-[10px] bg-red-950 text-red-400 border border-red-900/50 px-2 py-0.5 rounded-full">
                        {g}
                      </span>
                    ))}
                  </div>

                  <p className="text-neutral-400 text-xs line-clamp-3 leading-relaxed">
                    {movie.description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-neutral-500 text-sm col-span-full text-center py-12">
              No movies found. Add some movies using Thunder Client! 🎬
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;