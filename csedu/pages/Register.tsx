
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!agree) {
      setError('You must agree to the Terms and Conditions.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      try {
        const newUser = storageService.registerUser(name, email);
        storageService.loginUser(newUser);
        navigate('/');
      } catch (err) {
        setError('Registration failed. Please try again.');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#F8FAFC] px-4 py-12 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2ECC71]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0A2540]/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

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
          <h2 className="text-3xl font-bold text-[#0A2540] mt-8">Create Account</h2>
          <p className="text-gray-500 mt-2">Join the next generation of software engineers</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-[#0A2540]/5 p-8 border border-gray-100">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 flex items-center gap-3">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2ECC71] focus:bg-white outline-none transition-all placeholder:text-gray-300"
                placeholder="Enter your full name"
                required
              />
            </div>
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
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2ECC71] focus:bg-white outline-none transition-all placeholder:text-gray-300"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Confirm</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#2ECC71] focus:bg-white outline-none transition-all placeholder:text-gray-300"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            
            <div className="flex items-start bg-gray-50 p-4 rounded-xl border border-gray-100">
              <input
                id="terms"
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="h-5 w-5 text-[#2ECC71] focus:ring-[#2ECC71] border-gray-200 rounded mt-0.5 cursor-pointer"
                required
              />
              <label htmlFor="terms" className="ml-3 block text-[11px] text-gray-500 leading-normal font-medium">
                I agree to the <a href="#" className="text-[#2ECC71] font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-[#2ECC71] font-bold hover:underline">Privacy Policy</a> governing academic credentials.
              </label>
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
              ) : 'Sign Up'}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-gray-500 text-sm font-medium">
              Already have an account?{' '}
              <Link to="/login" className="text-[#2ECC71] font-bold hover:underline decoration-2 underline-offset-4">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        <p className="text-center mt-10 text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold">
          CS EduForge Technologies Identity System
        </p>
      </div>
    </div>
  );
};

export default Register;
