import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, Shield } from 'lucide-react';
import { api } from '../../services/api.js';
import { useAdminAuth } from '../../context/AdminAuthContext.jsx';

export function AdminLoginPage() {
  const [email, setEmail]           = useState('');
  const [password, setPassword]     = useState('');
  const [showPwd, setShowPwd]       = useState(false);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');
  const { login, isLoggedIn }       = useAdminAuth();
  const navigate                    = useNavigate();

  // Already logged in → redirect
  if (isLoggedIn) { navigate('/admin/dashboard', { replace: true }); return null; }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setError('');
    try {
      const data = await api.login(email, password);
      if (data.success && data.token) {
        login(data.admin, data.token);
        navigate('/admin/dashboard', { replace: true });
      } else {
        setError(data.message || 'Invalid credentials. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'Cannot connect to server. Make sure the backend is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#06152B] via-[#0B2347] to-[#133362] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#DEB152] text-[#0B2347] mb-4 shadow-lg">
            <Shield className="w-8 h-8" />
          </div>
          <h1 className="font-logo text-3xl font-extrabold text-white tracking-wider">NV ELITE</h1>
          <p className="font-logo text-[#DEB152] font-semibold mt-1 text-xs uppercase tracking-[0.25em]">BUILDER'S &amp; PROPERTIES</p>
          <p className="font-tagline italic text-slate-300 text-sm mt-1">Admin Portal · New Vision – New Beginnings!</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm font-medium">
                {error}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nvelite1999@gmail.com"
                  autoComplete="email"
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347] transition-colors"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-12 py-3 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:bg-white focus:outline-none focus:border-[#0B2347] focus:ring-1 focus:ring-[#0B2347] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 text-sm font-bold text-white bg-[#0B2347] hover:bg-[#133362] active:bg-[#06152B] disabled:opacity-60 disabled:cursor-not-allowed rounded-xl transition-colors shadow-md"
            >
              {loading ? 'Signing in…' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <a href="/" className="text-sm text-[#0B2347] hover:text-[#A8761E] font-semibold transition-colors">
              ← Back to NV Elite Website
            </a>
          </div>
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">
          NV Elite Builder's & Property's · Admin Access Only
        </p>
      </div>
    </div>
  );
}
