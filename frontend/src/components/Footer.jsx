import { useNavigate } from 'react-router-dom';

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 text-neutral-400 text-xs mt-16">
      
      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        
        {/* Column 1: Brand Info (Takes up 2 column spaces on larger screens) */}
        <div className="md:col-span-2 space-y-4">
          <h2 className="text-xl font-black text-red-600 tracking-tighter uppercase cursor-pointer flex items-center gap-1" onClick={() => navigate('/')}>
            Movie<span className="text-white bg-red-600 px-1.5 py-0.5 rounded text-xs font-bold">HUB</span>
          </h2>
          <p className="leading-relaxed text-neutral-500 pr-6">
            Your ultimate destination for high-quality streaming and entertainment. Discover the latest blockbusters, critically acclaimed TV shows, and trending global content all in one place.
          </p>
          {/* Social Icons Placeholder */}
          <div className="flex gap-3 pt-2 text-neutral-500">
            <span className="hover:text-red-500 cursor-pointer transition">▶ YouTube</span>
            <span className="hover:text-red-500 cursor-pointer transition">● Discord</span>
            <span className="hover:text-red-500 cursor-pointer transition">🐦 Twitter</span>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="space-y-3">
          <h3 className="text-white font-bold uppercase tracking-wider text-[11px] border-b border-neutral-800 pb-1.5 w-fit">Explore</h3>
          <ul className="space-y-2 font-medium">
            <li onClick={() => navigate('/')} className="hover:text-red-500 cursor-pointer transition">Homepage</li>
            <li className="hover:text-red-500 cursor-pointer transition">All Movies</li>
            <li className="hover:text-red-500 cursor-pointer transition">TV Series</li>
            <li className="hover:text-red-500 cursor-pointer transition">New Releases</li>
          </ul>
        </div>

        {/* Column 3: Top Genres */}
        <div className="space-y-3">
          <h3 className="text-white font-bold uppercase tracking-wider text-[11px] border-b border-neutral-800 pb-1.5 w-fit">Popular Genres</h3>
          <ul className="space-y-2 font-medium">
            <li className="hover:text-red-500 cursor-pointer transition">Action & Adventure</li>
            <li className="hover:text-red-500 cursor-pointer transition">Sci-Fi & Fantasy</li>
            <li className="hover:text-red-500 cursor-pointer transition">Thriller & Mystery</li>
            <li className="hover:text-red-500 cursor-pointer transition">Drama & Romance</li>
          </ul>
        </div>

        {/* Column 4: DMCA Disclaimer */}
        <div className="space-y-3">
          <h3 className="text-red-500 font-bold uppercase tracking-wider text-[11px] border-b border-neutral-800 pb-1.5 w-fit">Legal & Safety</h3>
          <p className="leading-relaxed text-neutral-500 text-[11px]">
            <strong>DMCA Notice:</strong> CinemaHUB does not store any files on its servers. All contents are fetched via third-party APIs. If you believe your copyrighted material is listed here illegally, please file a request for immediate removal.
          </p>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-neutral-950 border-t border-neutral-900 py-5 px-6 text-neutral-600 text-[11px]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>© 2026 CinemaHUB Network. All Rights Reserved. Built with MERN Stack.</span>
          <div className="flex gap-4 font-medium">
            <span className="hover:underline cursor-pointer hover:text-neutral-400 transition">Terms of Service</span>
            <span className="hover:underline cursor-pointer hover:text-neutral-400 transition">Privacy Policy</span>
            <span className="hover:underline cursor-pointer hover:text-neutral-400 transition">Contact Us</span>
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;