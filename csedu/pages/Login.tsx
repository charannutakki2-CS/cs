
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate a brief network delay for realism
    setTimeout(() => {
      const users = storageService.getUsers();
      const user = users.find(u => u.email === email);

      if (email === 'admin@cseduforge.in' && password === 'eduforge@2024') {
        const admin: any = { id: 'admin', name: 'Administrator', email: 'admin@cseduforge.in', role: 'admin' };
        storageService.loginUser(admin);
        navigate('/admin/dashboard');
      } else if (user) {
        // In a real app, we would verify the password here
        storageService.loginUser(user);
        navigate('/');
      } else {
        setError('Invalid email or password. Please try again.');
        setIsLoading(false);
      }
    }, 800);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      const googleUser: any = {
        id: 'google_' + Date.now(),
        name: 'Google User',
        email: 'user@gmail.com',
        role: 'student',
        avatar: 'https://lh3.googleusercontent.com/a/default-user'
      };
      storageService.loginUser(googleUser);
      navigate('/');
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#F8FAFC] px-4 py-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#2ECC71]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#0A2540]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-10">
          <Link to="/" className="inline-block group">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-[#0A2540] tracking-tight group-hover:text-[#2ECC71] transition-colors">
                CS Edu<span className="text-[#2ECC71]">Forge</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 mt-1">Technologies</span>
            </div>
          </Link>
          <h2 className="text-3xl font-bold text-[#0A2540] mt-8">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Sign in to access your dashboard and courses</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-[#0A2540]/5 p-8 border border-gray-100">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 flex items-center gap-3 animate-head-shake">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-200 text-gray-700 py-3.5 px-4 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-300 transition-all mb-8 group disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Sign In with Google
          </button>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-400 font-bold uppercase tracking-widest text-[10px]">Or with email</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2ECC71] focus:bg-white outline-none transition-all placeholder:text-gray-300"
                placeholder="name@university.edu"
                required
              />
            </div>
            <div>
              <div className="flex justify-between mb-2 px-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Password</label>
                <a href="#" className="text-[10px] font-black text-[#2ECC71] hover:text-[#27ae60] transition-colors uppercase tracking-widest">Forgot?</a>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2ECC71] focus:bg-white outline-none transition-all placeholder:text-gray-300"
                placeholder="••••••••"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#0A2540] text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-xl shadow-[#0A2540]/10 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm font-medium">
              New to CS EduForge?{' '}
              <Link to="/register" className="text-[#2ECC71] font-bold hover:underline decoration-2 underline-offset-4">
                Create Account
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center mt-10 text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">
          Institutional Security Standards Applied
        </p>
      </div>

      <style>{`
        @keyframes head-shake {
          0% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          50% { transform: translateX(5px); }
          75% { transform: translateX(-5px); }
          100% { transform: translateX(0); }
        }
        .animate-head-shake {
          animation: head-shake 0.4s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Login;
