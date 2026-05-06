// components/Header.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, X, Code2, Search, User, LogIn, UserPlus, XCircle,
  Maximize2, Minimize2, Sun, Moon, LayoutDashboard, UserCircle,
  Settings, LogOut, Heart, Bell, Sparkles
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { darkMode, setDarkMode } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showFloatingIcon, setShowFloatingIcon] = useState(false);
  const [floatingIcon, setFloatingIcon] = useState(null);
  
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDarkModeToggle = () => {
    setFloatingIcon(darkMode ? 'sun' : 'moon');
    setShowFloatingIcon(true);
    
    setTimeout(() => {
      setDarkMode(!darkMode);
    }, 200);
    
    setTimeout(() => {
      setShowFloatingIcon(false);
      setFloatingIcon(null);
    }, 1500);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.log(`Error: ${err.message}`);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/blog?search=${encodeURIComponent(searchQuery)}`;
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setIsUserDropdownOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Team', path: '/team' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;
  
  // Get user initial for avatar
  const getUserInitial = () => {
    if (user?.name) {
      return user.name.charAt(0).toUpperCase();
    }
    return 'U';
  };

  return (
    <>
      {/* Floating Icon Animation */}
      {showFloatingIcon && (
        <div className="fixed inset-0 z-[200] pointer-events-none overflow-hidden">
          <div className="absolute bottom-8 right-8 animate-floatFromCorner">
            {floatingIcon === 'moon' ? (
              <div className="relative">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-slate-100 to-white shadow-2xl shadow-white/30 flex items-center justify-center">
                  <Moon className="w-5 h-5 md:w-6 md:h-6 text-slate-700" fill="#e2e8f0" />
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-2xl shadow-amber-500/50 flex items-center justify-center">
                  <Sun className="w-5 h-5 md:w-6 md:h-6 text-white" fill="white" />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? darkMode 
            ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg' 
            : 'bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-lg'
          : darkMode
            ? 'bg-slate-900/80 backdrop-blur-sm border-b border-slate-800/50'
            : 'bg-white/80 backdrop-blur-sm border-b border-slate-100/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            
            {/* Logo - Large */}
            <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
              <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                darkMode 
                  ? 'bg-gradient-to-r from-indigo-600 to-pink-600 group-hover:shadow-lg group-hover:shadow-pink-500/30' 
                  : 'bg-gradient-to-r from-indigo-600 to-indigo-700 group-hover:shadow-lg group-hover:shadow-indigo-300'
              }`}>
                <Code2 className="text-white h-6 w-6 lg:h-7 lg:w-7 transition-transform group-hover:scale-110 duration-300" />
              </div>
              <div>
                <span className={`font-black text-2xl lg:text-3xl tracking-tight transition-colors duration-300 ${
                  darkMode ? 'text-white' : 'text-slate-800'
                }`}>
                  Lwal<span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Kuu</span>
                </span>
                <p className={`text-[10px] tracking-wider -mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  TECH SOLUTIONS
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/50 dark:bg-slate-800/30 rounded-full px-2 py-1.5 backdrop-blur-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 overflow-hidden group ${
                    isActive(link.path)
                      ? darkMode
                        ? 'text-white bg-gradient-to-r from-indigo-600 to-pink-600 shadow-lg shadow-indigo-500/30'
                        : 'text-white bg-gradient-to-r from-indigo-600 to-indigo-700 shadow-md shadow-indigo-200'
                      : darkMode
                        ? 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                        : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {!isActive(link.path) && (
                    <span className={`absolute inset-0 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ${
                      darkMode ? 'bg-slate-700/50' : 'bg-indigo-50'
                    }`} />
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop Right Section */}
            <div className="hidden lg:flex items-center gap-2">
              
              {/* Search Button */}
              <div className="relative">
                {isSearchOpen ? (
                  <form onSubmit={handleSearch} className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center animate-fadeIn z-50">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className={`w-64 px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 transition-all ${
                        darkMode 
                          ? 'bg-slate-700 border border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500'
                          : 'bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 shadow-sm focus:ring-indigo-500'
                      }`}
                      autoFocus
                    />
                    <button type="submit" className="absolute right-12 p-2 text-slate-400 hover:text-indigo-600 transition-colors">
                      <Search size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSearchOpen(false)}
                      className="ml-2 p-2 rounded-full text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
                    >
                      <XCircle size={20} />
                    </button>
                  </form>
                ) : (
                  <button
                    onClick={() => setIsSearchOpen(true)}
                    className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                      darkMode 
                        ? 'text-slate-300 hover:text-pink-400 hover:bg-slate-700' 
                        : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                    }`}
                    aria-label="Search"
                  >
                    <Search size={18} />
                  </button>
                )}
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={handleDarkModeToggle}
                className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'text-slate-300 hover:text-pink-400 hover:bg-slate-700' 
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
                aria-label="Toggle Dark Mode"
              >
                {darkMode ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
              </button>

              {/* Fullscreen Toggle */}
              <button
                onClick={toggleFullscreen}
                className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'text-slate-300 hover:text-pink-400 hover:bg-slate-700' 
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
                aria-label="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>

              {/* User Dropdown Menu - Based on Auth */}
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
                      darkMode 
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 flex items-center justify-center">
                      <span className="text-white text-sm font-bold">{getUserInitial()}</span>
                    </div>
                    <span className="text-sm font-medium hidden xl:inline">{user.name || 'User'}</span>
                  </button>

                  {/* Dropdown Menu */}
                  {isUserDropdownOpen && (
                    <div className={`absolute right-0 mt-2 w-64 rounded-xl shadow-xl border overflow-hidden animate-fadeInUp z-50 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-700' 
                        : 'bg-white border-slate-100'
                    }`}>
                      {/* User Info */}
                      <div className={`px-4 py-3 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 flex items-center justify-center">
                            <span className="text-white font-bold">{getUserInitial()}</span>
                          </div>
                          <div>
                            <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                              {user.name || 'John Doe'}
                            </p>
                            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                              {user.email || 'user@example.com'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <div className="py-2">
                        <Link
                          to="/profile"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-200 ${
                            darkMode 
                              ? 'text-slate-300 hover:bg-slate-700 hover:text-pink-400' 
                              : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                          }`}
                        >
                          <UserCircle size={18} />
                          My Profile
                        </Link>
                        <Link
                          to="/dashboard"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-200 ${
                            darkMode 
                              ? 'text-slate-300 hover:bg-slate-700 hover:text-pink-400' 
                              : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                          }`}
                        >
                          <LayoutDashboard size={18} />
                          Dashboard
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-200 ${
                            darkMode 
                              ? 'text-slate-300 hover:bg-slate-700 hover:text-pink-400' 
                              : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                          }`}
                        >
                          <Settings size={18} />
                          Settings
                        </Link>
                        <div className={`my-2 border-t ${darkMode ? 'border-slate-700' : 'border-slate-100'}`} />
                        <button
                          onClick={handleLogout}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors duration-200 ${
                            darkMode 
                              ? 'text-red-400 hover:bg-slate-700 hover:text-red-300' 
                              : 'text-red-600 hover:bg-red-50'
                          }`}
                        >
                          <LogOut size={18} />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                      darkMode 
                        ? 'text-slate-300 hover:text-pink-400 hover:bg-slate-700' 
                        : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                    }`}
                  >
                    Log In
                  </Link>
                  <Link
                    to="/signup"
                    className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 shadow-md ${
                      darkMode 
                        ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white hover:shadow-pink-500/30' 
                        : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-indigo-300'
                    }`}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={`p-2 rounded-full transition-all duration-300 ${
                  darkMode ? 'text-slate-300 hover:text-pink-400' : 'text-slate-600 hover:text-indigo-600'
                }`}
              >
                <Search size={20} />
              </button>
              <button
                onClick={handleDarkModeToggle}
                className={`p-2 rounded-full transition-all duration-300 ${
                  darkMode ? 'text-slate-300 hover:text-pink-400' : 'text-slate-600 hover:text-indigo-600'
                }`}
              >
                {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-600" />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`p-2 rounded-full transition-all duration-300 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute w-full transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className={`${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'} border-t shadow-xl`}>
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                    isActive(link.path)
                      ? darkMode
                        ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white'
                        : 'bg-indigo-600 text-white'
                      : darkMode
                        ? 'text-slate-300 hover:bg-slate-800 hover:text-pink-400'
                        : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Mobile User Menu */}
              <div className="pt-4 space-y-3 border-t border-slate-100 dark:border-slate-800 mt-2">
                {user ? (
                  <>
                    <Link
                      to="/profile"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-center px-5 py-3 rounded-xl font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/dashboard"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-center px-5 py-3 rounded-xl font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-center px-5 py-3 rounded-xl font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMenuOpen(false);
                      }}
                      className="block w-full text-center px-5 py-3 rounded-xl font-medium bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-center px-5 py-3 rounded-xl font-medium border border-indigo-600 text-indigo-600 dark:text-indigo-400"
                    >
                      Log In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsMenuOpen(false)}
                      className="block w-full text-center px-5 py-3 rounded-xl font-medium bg-gradient-to-r from-indigo-600 to-pink-600 text-white"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Search Overlay */}
      <div className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${
        isSearchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className={`min-h-screen p-4 ${darkMode ? 'bg-slate-900/98' : 'bg-white/98'} backdrop-blur-md`}>
          <div className="flex justify-between items-center mb-6">
            <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Search</h3>
            <button onClick={() => setIsSearchOpen(false)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <X size={24} className={darkMode ? 'text-slate-400' : 'text-slate-600'} />
            </button>
          </div>
          <form onSubmit={handleSearch}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className={`w-full px-5 py-4 rounded-xl border focus:outline-none focus:ring-2 transition ${
                darkMode 
                  ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-400 focus:ring-pink-500' 
                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
              }`}
              autoFocus
            />
            <button type="submit" className="mt-4 w-full py-4 bg-gradient-to-r from-indigo-600 to-pink-600 text-white rounded-xl font-bold hover:shadow-lg transition-all">
              Search
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Header;