import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-xl font-black uppercase tracking-wider bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent group-hover:from-rose-500 group-hover:to-red-600 transition-all duration-300">
                MovieHub
              </span>
              <span className="bg-red-600 text-[9px] font-black uppercase px-1.5 py-0.5 rounded text-white tracking-widest">
                PRO
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className={`text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
                isActive('/') ? 'text-red-500' : 'text-neutral-300 hover:text-white'
              }`}
            >
              Home
            </Link>
            {user && user.role === 'admin' && (
              <Link
                to="/dashboard"
                className={`text-xs font-bold uppercase tracking-wider transition-colors duration-200 ${
                  isActive('/dashboard') ? 'text-red-500' : 'text-neutral-300 hover:text-white'
                }`}
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* Desktop Right Actions (User auth buttons) */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-neutral-400">
                  👋 <span className="text-neutral-200">{user.username}</span>
                  {user.role === 'admin' && (
                    <span className="ml-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                      Admin
                    </span>
                  )}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-md transition duration-200 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-neutral-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors duration-200"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded shadow-lg shadow-red-600/10 transition-all duration-200"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-900 focus:outline-none transition duration-200 cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-neutral-950 border-b border-neutral-900">
          <div className="px-2 pt-2 pb-4 space-y-2 sm:px-3">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                isActive('/') ? 'bg-neutral-900 text-red-500' : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              Home
            </Link>
            {user && user.role === 'admin' && (
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-colors ${
                  isActive('/dashboard') ? 'bg-neutral-900 text-red-500' : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                }`}
              >
                Dashboard
              </Link>
            )}
            
            {/* Divider */}
            <div className="border-t border-neutral-900 my-2"></div>

            {user ? (
              <div className="px-3 py-2 space-y-3">
                <div className="text-xs font-bold text-neutral-400 flex items-center justify-between">
                  <span>👋 <span className="text-neutral-200">{user.username}</span></span>
                  {user.role === 'admin' && (
                    <span className="bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                      Admin
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="w-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-bold uppercase tracking-wider py-2 rounded transition cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="px-3 py-2 space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block text-center text-neutral-300 hover:text-white text-xs font-bold uppercase tracking-wider py-2 rounded transition border border-neutral-900 hover:bg-neutral-900"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="block text-center bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider py-2 rounded transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;