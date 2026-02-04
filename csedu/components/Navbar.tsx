
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';
import { User } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentUser(storageService.getCurrentUser());
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Courses & Internships', path: '/courses' },
    { name: 'Verify Certificate', path: '/verify' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = () => {
    storageService.logout();
    setCurrentUser(null);
    navigate('/');
    setIsOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-[#0A2540] text-white sticky top-0 z-50 shadow-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex flex-col hover:opacity-90 transition-opacity">
              <span className="text-xl font-bold tracking-tight">CS Edu<span className="text-[#2ECC71]">Forge</span></span>
              <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-gray-400">Technologies</span>
            </Link>
          </div>
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                    isActive(link.path)
                      ? 'text-[#2ECC71]'
                      : 'hover:text-[#2ECC71]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              <div className="h-6 w-px bg-white/10 mx-2"></div>

              {currentUser ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#2ECC71] flex items-center justify-center text-xs font-bold text-white uppercase overflow-hidden border-2 border-white/20">
                      {currentUser.name.charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-gray-200">{currentUser.name}</span>
                  </div>
                  {currentUser.role === 'admin' && (
                    <Link
                      to="/admin/dashboard"
                      className="px-4 py-2 bg-[#2ECC71] text-[#0A2540] rounded-md text-[10px] font-black tracking-widest hover:bg-white transition-all shadow-lg shadow-[#2ECC71]/10"
                    >
                      ADMIN
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="text-[10px] font-black text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest px-2"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Link
                    to="/login"
                    className="text-xs font-bold uppercase tracking-widest hover:text-[#2ECC71] transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-6 py-3 bg-[#2ECC71] text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#27ae60] transition-all shadow-xl shadow-[#2ECC71]/20"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#0A2540] border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path) ? 'text-[#2ECC71] bg-white/5' : 'hover:bg-gray-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="border-t border-white/10 my-2 pt-2">
              {currentUser ? (
                <>
                  <div className="px-3 py-2 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#2ECC71] flex items-center justify-center text-xs font-bold text-white uppercase overflow-hidden">
                      {currentUser.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{currentUser.name}</span>
                  </div>
                  {currentUser.role === 'admin' && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 rounded-md text-base font-medium text-[#2ECC71]"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-400"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 p-2">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="text-center py-2 border border-white/20 rounded-lg text-sm font-bold"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="text-center py-2 bg-[#2ECC71] rounded-lg text-sm font-bold text-white"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
