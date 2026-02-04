
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { storageService } from '../services/storage';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaString, setCaptchaString] = useState('');
  const [error, setError] = useState('');
  const [lockoutTime, setLockoutTime] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const generateCaptcha = useCallback(() => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Avoid ambiguous characters
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaString(result);
    setCaptchaInput('');
  }, []);

  useEffect(() => {
    if (storageService.getAuth()) {
      navigate('/admin/dashboard');
    }
    generateCaptcha();

    // Check lockout every second
    const interval = setInterval(() => {
      const remaining = storageService.getLockoutRemaining();
      setLockoutTime(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [navigate, generateCaptcha]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (lockoutTime > 0) {
      setError(`Maximum attempts exceeded. Please wait ${Math.ceil(lockoutTime / 60000)} minutes.`);
      return;
    }

    if (captchaInput.toUpperCase() !== captchaString) {
      setError('Invalid CAPTCHA security code.');
      generateCaptcha();
      return;
    }

    setIsLoading(true);

    // Simulate network latency
    setTimeout(() => {
      // In a real app, this would be an API call
      if (username === 'admin' && password === 'eduforge@2024') {
        storageService.setAuth('mock-jwt-token');
        storageService.resetLoginAttempts();
        navigate('/admin/dashboard');
      } else {
        const tracker = storageService.recordFailedAttempt();
        const attemptsLeft = 5 - tracker.count;
        
        if (attemptsLeft <= 0) {
          setError('Account locked due to multiple failed attempts. Please try again later.');
        } else {
          setError(`Invalid administrative credentials. ${attemptsLeft} attempts remaining.`);
        }
        setIsLoading(false);
        generateCaptcha();
      }
    }, 1000);
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / 1000 / 60) % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <div className="bg-[#0A2540] inline-block p-3 rounded-xl mb-4">
            <svg className="w-8 h-8 text-[#2ECC71]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[#0A2540]">Admin Secure Portal</h1>
          <p className="text-gray-500 text-sm mt-2">Protected environment for authorized personnel only</p>
        </div>

        {lockoutTime > 0 && (
          <div className="bg-orange-50 text-orange-700 p-4 rounded-lg text-sm mb-6 border border-orange-200 flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <p className="font-bold">Security Lockout Active</p>
              <p>Try again in <span className="font-mono">{formatTime(lockoutTime)}</span></p>
            </div>
          </div>
        )}

        {error && lockoutTime <= 0 && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm mb-6 border border-red-100 animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Username</label>
            <input
              type="text"
              value={username}
              disabled={lockoutTime > 0 || isLoading}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2ECC71] outline-none transition-all disabled:bg-gray-50"
              placeholder="Internal ID"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              value={password}
              disabled={lockoutTime > 0 || isLoading}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2ECC71] outline-none transition-all disabled:bg-gray-50"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Security Verification</label>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex-grow bg-[#0A2540] text-white p-3 rounded-lg font-mono text-xl tracking-[0.4em] font-bold text-center select-none italic relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_#fff_1px,_transparent_1px)] bg-[length:4px_4px]"></div>
                {captchaString}
              </div>
              <button
                type="button"
                onClick={generateCaptcha}
                disabled={lockoutTime > 0 || isLoading}
                className="p-3 text-gray-400 hover:text-[#2ECC71] transition-colors"
                title="Refresh CAPTCHA"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
              </button>
            </div>
            <input
              type="text"
              value={captchaInput}
              disabled={lockoutTime > 0 || isLoading}
              onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2ECC71] outline-none transition-all text-center font-mono font-bold text-lg"
              placeholder="Enter Code"
              maxLength={6}
              required
            />
          </div>

          <button
            type="submit"
            disabled={lockoutTime > 0 || isLoading}
            className="w-full bg-[#0A2540] text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg shadow-[#0A2540]/20 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Verifying...
              </>
            ) : (
              'Secure Login'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-[10px] text-gray-400 uppercase tracking-tighter leading-relaxed">
            Authorized Personnel only. IP Address and login attempts are logged for security auditing. 
            Unauthorized access will be prosecuted under IT Act.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
