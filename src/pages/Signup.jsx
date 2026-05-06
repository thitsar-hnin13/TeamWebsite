// src/pages/Signup.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, Mail, Lock, UserPlus, Eye, EyeOff, Sparkles,
  Github, Facebook, Twitter, ArrowRight, Shield
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const { darkMode } = useTheme();
  const { signup } = useAuth();
  const navigate = useNavigate();
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    
    setIsLoading(true);
    setError('');
    
    try {
      await signup(formData.name, formData.email, formData.password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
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
        <div className={`p-6 md:p-8 rounded-3xl shadow-2xl border transition-all duration-500 ${
          darkMode ? 'bg-slate-800/90 border-slate-700 backdrop-blur-sm' : 'bg-white/90 border-slate-100 backdrop-blur-sm'
        }`}>
          
          {/* Header */}
          <div className="text-center mb-6">
            <div className={`relative w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl transition-all duration-300 hover:scale-110 ${
              darkMode ? 'bg-gradient-to-r from-indigo-600 to-pink-600' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
            }`}>
              <UserPlus className="text-white" size={34} />
              <div className="absolute -top-2 -right-2 animate-ping-slow">
                <Sparkles className="w-4 h-4 text-yellow-400" />
              </div>
            </div>
            <h1 className={`text-3xl font-black mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Create Account</h1>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Join Lwal Kuu Tech community</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className={`mb-4 p-3 rounded-xl text-sm text-center border ${
              darkMode ? 'bg-red-900/20 border-red-500/30 text-red-400' : 'bg-red-50 border-red-200 text-red-600'
            }`}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition ${
                  darkMode ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500' : 'bg-slate-50 border-slate-200 focus:ring-indigo-500'
                }`}
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition ${
                  darkMode ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500' : 'bg-slate-50 border-slate-200 focus:ring-indigo-500'
                }`}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition pr-10 ${
                    darkMode ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500' : 'bg-slate-50 border-slate-200 focus:ring-indigo-500'
                  }`}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition pr-10 ${
                    darkMode ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500' : 'bg-slate-50 border-slate-200 focus:ring-indigo-500'
                  }`}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2">
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3.5 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:scale-105 ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : darkMode ? 'bg-gradient-to-r from-pink-600 to-indigo-600 hover:shadow-pink-500/30' : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:shadow-indigo-300'
              }`}
            >
              {isLoading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><UserPlus size={18} /> Create Account</>}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className={`absolute inset-0 flex items-center ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
              <div className="w-full border-t"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className={`px-3 bg-transparent ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Or sign up with</span>
            </div>
          </div>

          {/* Social Signup */}
          <div className="flex gap-3">
            {[Github, Facebook, Twitter].map((Icon, i) => (
              <button key={i} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 ${
                darkMode ? 'bg-slate-700 text-slate-300 hover:bg-gradient-to-r hover:from-pink-600 hover:to-indigo-600 hover:text-white' : 'bg-slate-100 text-slate-600 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700 hover:text-white'
              }`}>
                <Icon size={20} />
              </button>
            ))}
          </div>

          {/* Footer */}
          <p className={`text-center mt-6 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Already have an account?{' '}
            <Link to="/login" className={`font-bold transition-all duration-300 hover:underline ${darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'}`}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;