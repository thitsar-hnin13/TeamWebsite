// src/pages/Login.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, Lock, LogIn, Eye, EyeOff, Sparkles, 
  Github, Facebook, Twitter, ArrowRight, Shield,
  Fingerprint, Smartphone
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { darkMode } = useTheme();
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      await login(formData.email, formData.password);
      // Redirect to home page after successful login
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  // Demo credentials
  const demoCredentials = {
    email: 'demo@lwalkuu.com',
    password: 'demo123'
  };

  const handleDemoLogin = () => {
    setFormData({
      email: demoCredentials.email,
      password: demoCredentials.password
    });
  };

  return (
    <div className={`min-h-screen flex items-center justify-center py-20 px-4 transition-all duration-500 relative overflow-hidden ${
      darkMode ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 to-indigo-50/30'
    }`}>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow ${
          darkMode ? 'bg-indigo-600/20' : 'bg-indigo-200/50'
        }`}></div>
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000 ${
          darkMode ? 'bg-pink-600/20' : 'bg-pink-200/50'
        }`}></div>
      </div>

      <div className={`max-w-md w-full relative z-10 animate-fadeInUp`}>
        
        {/* Card Container */}
        <div className={`p-6 md:p-8 rounded-3xl shadow-2xl border transition-all duration-500 hover:shadow-xl ${
          darkMode 
            ? 'bg-slate-800/90 border-slate-700 backdrop-blur-sm' 
            : 'bg-white/90 border-slate-100 backdrop-blur-sm'
        }`}>
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`relative w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl transition-all duration-300 hover:scale-110 ${
              darkMode 
                ? 'bg-gradient-to-r from-indigo-600 to-pink-600' 
                : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
            }`}>
              <LogIn className="text-white" size={34} />
              <div className="absolute -top-2 -right-2 animate-ping-slow">
                <Sparkles className="w-4 h-4 text-yellow-400" />
              </div>
            </div>
            
            <h1 className={`text-3xl font-black mb-2 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Welcome Back
            </h1>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Sign in to continue to your account
            </p>
          </div>

          {/* Demo Credentials Notice */}
          <div className={`mb-6 p-3 rounded-xl text-center text-sm border ${
            darkMode 
              ? 'bg-indigo-900/20 border-indigo-500/30 text-indigo-300' 
              : 'bg-indigo-50 border-indigo-200 text-indigo-700'
          }`}>
            <p className="flex items-center justify-center gap-2">
              <Fingerprint size={16} />
              Demo: demo@lwalkuu.com / demo123
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className={`mb-4 p-3 rounded-xl text-sm text-center border ${
              darkMode 
                ? 'bg-red-900/20 border-red-500/30 text-red-400' 
                : 'bg-red-50 border-red-200 text-red-600'
            }`}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className={`block text-sm font-bold mb-2 ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Email Address
              </label>
              <div className="relative group">
                <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? 'text-slate-500 group-hover:text-pink-400' : 'text-slate-400 group-hover:text-indigo-600'
                }`} size={18} />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`w-full pl-12 pr-4 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                    darkMode 
                      ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500 focus:border-pink-500'
                      : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-bold mb-2 ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Password
              </label>
              <div className="relative group">
                <Lock className={`absolute left-4 top-1/2 -translate-y-1/2 transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? 'text-slate-500 group-hover:text-pink-400' : 'text-slate-400 group-hover:text-indigo-600'
                }`} size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className={`w-full pl-12 pr-12 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                    darkMode 
                      ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500 focus:border-pink-500'
                      : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-300 hover:scale-110"
                >
                  {showPassword ? (
                    <EyeOff className={darkMode ? 'text-slate-500 hover:text-pink-400' : 'text-slate-400 hover:text-indigo-600'} size={18} />
                  ) : (
                    <Eye className={darkMode ? 'text-slate-500 hover:text-pink-400' : 'text-slate-400 hover:text-indigo-600'} size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" 
                />
                <span className={`text-sm transition-colors duration-300 group-hover:text-indigo-600 ${
                  darkMode ? 'text-slate-400 group-hover:text-pink-400' : 'text-slate-600'
                }`}>
                  Remember me
                </span>
              </label>
              <Link 
                to="/forgot-password" 
                className={`text-sm transition-all duration-300 hover:underline ${
                  darkMode ? 'text-indigo-400 hover:text-pink-400' : 'text-indigo-600 hover:text-indigo-800'
                }`}
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3.5 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:scale-105 ${
                isLoading 
                  ? 'bg-indigo-400 cursor-not-allowed' 
                  : darkMode
                    ? 'bg-gradient-to-r from-pink-600 to-indigo-600 hover:shadow-xl hover:shadow-pink-500/30'
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:shadow-xl hover:shadow-indigo-300'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Demo Button */}
          <button
            onClick={handleDemoLogin}
            className={`w-full mt-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 border ${
              darkMode 
                ? 'border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-pink-400 hover:border-pink-500' 
                : 'border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
            }`}
          >
            <Smartphone size={16} />
            Try Demo Account
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className={`absolute inset-0 flex items-center ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <div className="w-full border-t"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className={`px-3 bg-transparent ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                Or continue with
              </span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="flex gap-3">
            <SocialLoginButton 
              icon={<Github size={20} />} 
              label="GitHub" 
              darkMode={darkMode}
              onClick={() => console.log('GitHub login')}
            />
            <SocialLoginButton 
              icon={<Facebook size={20} />} 
              label="Facebook" 
              darkMode={darkMode}
              onClick={() => console.log('Facebook login')}
            />
            <SocialLoginButton 
              icon={<Twitter size={20} />} 
              label="Twitter" 
              darkMode={darkMode}
              onClick={() => console.log('Twitter login')}
            />
          </div>

          {/* Footer */}
          <p className={`text-center mt-6 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Don't have an account?{' '}
            <Link 
              to="/signup" 
              className={`font-bold transition-all duration-300 hover:underline ${
                darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
              }`}
            >
              Create Account
            </Link>
          </p>

          {/* Security Note */}
          <div className={`mt-6 pt-4 text-center text-xs border-t flex items-center justify-center gap-2 ${
            darkMode ? 'border-slate-700 text-slate-500' : 'border-slate-100 text-slate-400'
          }`}>
            <Shield size={14} />
            Secure login with 256-bit encryption
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Social Login Button Component ---
const SocialLoginButton = ({ icon, label, darkMode, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 ${
      darkMode 
        ? 'bg-slate-700 text-slate-300 hover:bg-gradient-to-r hover:from-pink-600 hover:to-indigo-600 hover:text-white' 
        : 'bg-slate-100 text-slate-600 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700 hover:text-white'
    }`}
  >
    {icon}
    <span className="hidden sm:inline">{label}</span>
  </button>
);

export default Login;