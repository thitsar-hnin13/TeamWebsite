// components/Footer.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Facebook, Github, Linkedin, Mail, MapPin, Phone, Twitter, 
  Globe, Instagram, Youtube, Send, Heart, Sparkles, 
  ArrowRight, Clock, Award, Shield, Zap, Code2
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { darkMode } = useTheme();
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribeStatus('success');
      setTimeout(() => setSubscribeStatus(''), 3000);
      setEmail('');
    }
  };

  const currentYear = new Date().getFullYear();

  // Footer links data
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Team', path: '/team' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const services = [
    'Web Development', 'Mobile Apps', 'UI/UX Design', 
    'Cloud Solutions', 'AI Integration', 'Cyber Security',
    'SEO & Marketing', 'IT Consulting'
  ];

  const socialLinks = [
    { icon: Facebook, link: '#', color: 'hover:bg-[#1877F2]', label: 'Facebook' },
    { icon: Twitter, link: '#', color: 'hover:bg-[#1DA1F2]', label: 'Twitter' },
    { icon: Linkedin, link: '#', color: 'hover:bg-[#0A66C2]', label: 'LinkedIn' },
    { icon: Github, link: '#', color: 'hover:bg-[#333]', label: 'GitHub' },
    { icon: Instagram, link: '#', color: 'hover:bg-[#E4405F]', label: 'Instagram' },
    { icon: Youtube, link: '#', color: 'hover:bg-[#FF0000]', label: 'YouTube' },
  ];

  const stats = [
    { value: '50+', label: 'Projects Completed', icon: <Code2 size={16} /> },
    { value: '30+', label: 'Happy Clients', icon: <Heart size={16} /> },
    { value: '24/7', label: 'Support', icon: <Clock size={16} /> },
    { value: '100%', label: 'Satisfaction', icon: <Award size={16} /> },
  ];

  return (
    <footer className={`relative overflow-hidden transition-all duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' 
        : 'bg-gradient-to-br from-white via-slate-50 to-white'
    }`}>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow ${
          darkMode ? 'bg-indigo-600/10' : 'bg-indigo-200/30'
        }`}></div>
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000 ${
          darkMode ? 'bg-pink-600/10' : 'bg-pink-200/30'
        }`}></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Section with Newsletter */}
          <div className={`mb-12 pb-8 border-b ${
            darkMode ? 'border-slate-800' : 'border-slate-200'
          }`}>
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
                  <span className={`text-sm font-bold uppercase tracking-wider ${
                    darkMode ? 'text-pink-400' : 'text-indigo-600'
                  }`}>
                    Stay Updated
                  </span>
                </div>
                <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  Subscribe to Our <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Newsletter</span>
                </h3>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Get the latest updates on new projects, blog posts, and exclusive offers.
                </p>
              </div>
              <div>
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className={`flex-1 px-5 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:ring-pink-500 focus:border-pink-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:ring-indigo-500 focus:border-indigo-500'
                    }`}
                  />
                  <button
                    type="submit"
                    className={`group px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 ${
                      darkMode 
                        ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white hover:shadow-xl hover:shadow-pink-500/30'
                        : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-xl hover:shadow-indigo-300'
                    }`}
                  >
                    Subscribe
                    <Send size={18} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
                {subscribeStatus === 'success' && (
                  <p className={`text-xs mt-2 animate-fadeIn flex items-center gap-1 ${
                    darkMode ? 'text-green-400' : 'text-green-600'
                  }`}>
                    <Heart size={12} />
                    Thank you for subscribing!
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
            
            {/* Column 1: Brand Info */}
            <div className="space-y-4 animate-fadeInUp" style={{ animationDelay: '0ms' }}>
              <Link to="/" className="group inline-flex items-center gap-2">
                <div className={`p-2 rounded-xl transition-all duration-300 group-hover:scale-105 ${
                  darkMode 
                    ? 'bg-gradient-to-r from-indigo-600 to-pink-600' 
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
                }`}>
                  <Code2 className="text-white h-5 w-5" />
                </div>
                <span className={`font-bold text-xl tracking-tight ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  Lwal<span className="text-indigo-500 dark:text-indigo-400">Kuu</span>
                </span>
              </Link>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                သင့်လုပ်ငန်းအတွက် ခေတ်မီဆန်းသစ်သော Software များကို ဖန်တီးပေးနေသည့် Professional Developer အဖွဲ့ဖြစ်သည်။
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {stats.map((stat, idx) => (
                  <div key={idx} className={`p-2 rounded-lg text-center transition-all duration-300 hover:scale-105 ${
                    darkMode ? 'bg-slate-800/50' : 'bg-slate-100'
                  }`}>
                    <div className="flex items-center justify-center gap-1 text-indigo-500">
                      {stat.icon}
                      <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {stat.value}
                      </span>
                    </div>
                    <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className={`text-sm font-bold mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Follow Us
                </h4>
                <div className="flex flex-wrap gap-2">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.link}
                      target="_blank"
                      rel="noreferrer"
                      className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${social.color} ${
                        darkMode 
                          ? 'bg-slate-800 text-slate-400 hover:text-white' 
                          : 'bg-slate-100 text-slate-500 hover:text-white'
                      }`}
                      aria-label={social.label}
                    >
                      <social.icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="animate-fadeInUp" style={{ animationDelay: '100ms' }}>
              <h4 className={`text-lg font-bold mb-6 flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <Zap size={18} className="text-indigo-500" />
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <Link
                      to={link.path}
                      className={`group flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 ${
                        darkMode ? 'text-slate-400 hover:text-pink-400' : 'text-slate-500 hover:text-indigo-600'
                      }`}
                    >
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <h4 className={`text-lg font-bold mb-6 flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <Shield size={18} className="text-indigo-500" />
                Our Services
              </h4>
              <ul className="grid grid-cols-1 gap-2">
                {services.slice(0, 8).map((service, idx) => (
                  <li key={idx}>
                    <Link
                      to="/services"
                      className={`group flex items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 ${
                        darkMode ? 'text-slate-400 hover:text-pink-400' : 'text-slate-500 hover:text-indigo-600'
                      }`}
                    >
                      <span className="w-1 h-1 rounded-full bg-indigo-500 group-hover:scale-150 transition-all" />
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div className="animate-fadeInUp" style={{ animationDelay: '300ms' }}>
              <h4 className={`text-lg font-bold mb-6 flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <Globe size={18} className="text-indigo-500" />
                Get in Touch
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 group">
                  <MapPin size={18} className={`flex-shrink-0 mt-0.5 transition-colors duration-300 ${
                    darkMode ? 'text-pink-400 group-hover:text-pink-300' : 'text-indigo-600 group-hover:text-indigo-700'
                  }`} />
                  <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    No.123, Tech Plaza, Yangon, Myanmar
                  </span>
                </li>
                <li className="flex items-center gap-3 group">
                  <Phone size={18} className={`transition-colors duration-300 ${
                    darkMode ? 'text-pink-400 group-hover:text-pink-300' : 'text-indigo-600 group-hover:text-indigo-700'
                  }`} />
                  <a href="tel:+959123456789" className={`text-sm transition-colors duration-300 ${
                    darkMode ? 'text-slate-400 hover:text-pink-400' : 'text-slate-500 hover:text-indigo-600'
                  }`}>
                    +95 9 123 456 789
                  </a>
                </li>
                <li className="flex items-center gap-3 group">
                  <Mail size={18} className={`transition-colors duration-300 ${
                    darkMode ? 'text-pink-400 group-hover:text-pink-300' : 'text-indigo-600 group-hover:text-indigo-700'
                  }`} />
                  <a href="mailto:hello@lwalkuu.com" className={`text-sm transition-colors duration-300 ${
                    darkMode ? 'text-slate-400 hover:text-pink-400' : 'text-slate-500 hover:text-indigo-600'
                  }`}>
                    hello@lwalkuu.com
                  </a>
                </li>
                <li className="flex items-center gap-3 group">
                  <Globe size={18} className={`transition-colors duration-300 ${
                    darkMode ? 'text-pink-400 group-hover:text-pink-300' : 'text-indigo-600 group-hover:text-indigo-700'
                  }`} />
                  <a href="#" className={`text-sm transition-colors duration-300 ${
                    darkMode ? 'text-slate-400 hover:text-pink-400' : 'text-slate-500 hover:text-indigo-600'
                  }`}>
                    www.lwalkuu.com
                  </a>
                </li>
              </ul>

              {/* Working Hours */}
              <div className={`mt-6 p-4 rounded-xl ${
                darkMode ? 'bg-slate-800/50' : 'bg-slate-100'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <Clock size={14} className="text-indigo-500" />
                  <span className={`text-xs font-bold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Working Hours
                  </span>
                </div>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Mon - Fri: 9:00 AM - 6:00 PM
                </p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Sat - Sun: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className={`pt-8 mt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm ${
            darkMode ? 'border-slate-800' : 'border-slate-200'
          }`}>
            <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              © {currentYear} Lwal Kuu Tech. All rights reserved. | Made with{' '}
              <Heart size={12} className="inline text-red-500 animate-pulse" /> in Myanmar
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/privacy" 
                className={`text-xs transition-all duration-300 hover:underline ${
                  darkMode ? 'text-slate-500 hover:text-pink-400' : 'text-slate-400 hover:text-indigo-600'
                }`}
              >
                Privacy Policy
              </Link>
              <span className={`text-xs ${darkMode ? 'text-slate-700' : 'text-slate-300'}`}>|</span>
              <Link 
                to="/terms" 
                className={`text-xs transition-all duration-300 hover:underline ${
                  darkMode ? 'text-slate-500 hover:text-pink-400' : 'text-slate-400 hover:text-indigo-600'
                }`}
              >
                Terms of Service
              </Link>
              <span className={`text-xs ${darkMode ? 'text-slate-700' : 'text-slate-300'}`}>|</span>
              <Link 
                to="/cookies" 
                className={`text-xs transition-all duration-300 hover:underline ${
                  darkMode ? 'text-slate-500 hover:text-pink-400' : 'text-slate-400 hover:text-indigo-600'
                }`}
              >
                Cookie Policy
              </Link>
            </div>
          </div>

          {/* Scroll to Top Button */}
          <div className="flex justify-center mt-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`group p-3 rounded-full transition-all duration-300 hover:scale-110 shadow-lg ${
                darkMode 
                  ? 'bg-slate-800 text-slate-400 hover:bg-pink-600 hover:text-white' 
                  : 'bg-white text-slate-500 hover:bg-indigo-600 hover:text-white'
              }`}
              aria-label="Scroll to top"
            >
              <ArrowRight size={18} className="rotate-[-90deg]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;