// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Sparkles, Zap, Star, TrendingUp, Users, 
  Globe, Smartphone, Layout, CheckCircle, Code2 
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const { darkMode } = useTheme();

  return (
    <div className="w-full transition-colors duration-300">
      
      {/* HERO SECTION - We design first class SaaS */}
      <section className={`min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-32 transition-colors duration-300 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse ${
            darkMode ? 'bg-indigo-600/20' : 'bg-indigo-200/50'
          }`}></div>
          <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl animate-pulse animation-delay-2000 ${
            darkMode ? 'bg-pink-600/20' : 'bg-pink-200/50'
          }`}></div>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full filter blur-3xl ${
            darkMode ? 'bg-purple-600/10' : 'bg-purple-200/30'
          }`}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center">
            
            {/* "We design first" Badge with animation */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
              <Sparkles className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
              <span className={`text-sm font-medium ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                We design first
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight">
              <span className={darkMode ? 'text-white' : 'text-slate-900'}>class </span>
              <span className={`bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent animate-gradient`}>
                SaaS
              </span>
              <span className={darkMode ? 'text-white' : 'text-slate-900'}> ✨</span>
            </h1>

            {/* Subtitle */}
            <p className={`text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              from generative models to agentic automation
            </p>

            {/* Stats Grid */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 lg:gap-16 mb-12">
              <StatCard number="572" suffix="k" icon={<TrendingUp />} label="Projects" darkMode={darkMode} />
              <StatCard number="468" suffix="k" icon={<Users />} label="Clients" darkMode={darkMode} />
              <StatCard number="1.5" suffix="k" icon={<Star />} label="Reviews" darkMode={darkMode} />
              <StatCard number="794" suffix="k" icon={<Sparkles />} label="Downloads" darkMode={darkMode} />
            </div>

            {/* CTA Buttons with hover effects */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Link
                to="/services"
                className={`group px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-lg ${
                  darkMode 
                    ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white hover:shadow-xl hover:shadow-pink-500/30' 
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-xl hover:shadow-indigo-300'
                }`}
              >
                Start Project Brief
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/portfolio"
                className={`group px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 flex items-center gap-2 ${
                  darkMode 
                    ? 'border-indigo-500 text-indigo-400 hover:bg-pink-500/10 hover:border-pink-500 hover:text-pink-400' 
                    : 'border-indigo-600 text-indigo-600 hover:bg-indigo-50'
                }`}
              >
                Browse Profiles
                <Code2 className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Price Badge / SAPFORCE */}
            <div className={`inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 ${
              darkMode ? 'bg-slate-800/80 backdrop-blur-sm border border-slate-700' : 'bg-white shadow-lg border border-slate-100'
            }`}>
              <div className={`p-1.5 rounded-full ${darkMode ? 'bg-pink-500/20' : 'bg-indigo-100'}`}>
                <Zap className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
              </div>
              <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>SAPFORCE.</span>
              <span className={`text-xl font-black ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>$258.00</span>
              <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Get 20% off your first month!
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW SECTION */}
      <section className={`py-24 transition-colors duration-300 ${
        darkMode ? 'bg-slate-800/50' : 'bg-slate-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4">
              <Sparkles className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
              <span className={`text-sm font-medium uppercase tracking-wider ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                What We Offer
              </span>
            </div>
            <h2 className={`text-3xl md:text-4xl font-black transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Explore Our Services
            </h2>
            <p className={`mt-4 text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Get recommendations and proposals from our expert team
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <HomeServiceCard 
              icon={<Globe />} 
              title="Web Development" 
              desc="မြန်ဆန်၍ လုံခြုံစိတ်ချရသော ခေတ်မီ Website များ။"
              darkMode={darkMode}
            />
            <HomeServiceCard 
              icon={<Smartphone />} 
              title="Mobile Apps" 
              desc="iOS နှင့် Android အတွက် သပ်ရပ်သော Application များ။"
              darkMode={darkMode}
            />
            <HomeServiceCard 
              icon={<Layout />} 
              title="UI/UX Design" 
              desc="အသုံးပြုရလွယ်ကူပြီး မျက်စိပသာဒဖြစ်စေသော ဒီဇိုင်းများ။"
              darkMode={darkMode}
            />
          </div>

          {/* Additional Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <div className={`p-6 rounded-2xl border transition-all duration-300 group hover:scale-105 ${
              darkMode 
                ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-slate-100 hover:shadow-xl'
            }`}>
              <h3 className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Find and message talent directly
              </h3>
              <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
                Browse through our expert developers and connect with them instantly.
              </p>
            </div>
            <div className={`p-6 rounded-2xl border transition-all duration-300 group hover:scale-105 ${
              darkMode 
                ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800' 
                : 'bg-white border-slate-100 hover:shadow-xl'
            }`}>
              <h3 className={`font-bold text-lg mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Hire quickly with pre-packaged services
              </h3>
              <p className={darkMode ? 'text-slate-400' : 'text-slate-600'}>
                Get started faster with our ready-to-use service packages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE / HIRE SECTION */}
      <section className={`py-20 transition-colors duration-300 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <ExploreCard 
              title="Shots" 
              description="Explore creative works"
              icon={<Sparkles />}
              darkMode={darkMode}
            />
            <ExploreCard 
              title="Hire Talent" 
              description="Find expert developers"
              icon={<Users />}
              darkMode={darkMode}
            />
            <ExploreCard 
              title="Get Hired" 
              description="Join our team"
              icon={<Code2 />}
              darkMode={darkMode}
            />
            <ExploreCard 
              title="Community" 
              description="Connect with developers"
              icon={<Globe />}
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className={`py-20 transition-colors duration-300 ${
        darkMode ? 'bg-gradient-to-r from-indigo-900 to-pink-900' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
      }`}>
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            Ready to Build Something Great?
          </h2>
          <p className="text-lg mb-10 leading-relaxed text-indigo-100">
            Get 20% (up to $100) off your first payment for a limited time!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className={`group px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 ${
                darkMode 
                  ? 'bg-white text-indigo-900 hover:bg-pink-100 hover:text-pink-600' 
                  : 'bg-white text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/services"
              className={`group px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 ${
                darkMode 
                  ? 'border-white text-white hover:bg-white/10' 
                  : 'border-white text-white hover:bg-white/10'
              }`}
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Stat Card Component ---
const StatCard = ({ number, suffix, icon, label, darkMode }) => (
  <div className="text-center group cursor-pointer">
    <div className="flex items-center justify-center gap-2">
      <span className={`text-3xl md:text-4xl font-black transition-all duration-300 group-hover:scale-110 inline-block ${
        darkMode ? 'text-white' : 'text-slate-900'
      }`}>
        {number}{suffix}
      </span>
      <div className={`transition-all duration-300 group-hover:rotate-12 ${
        darkMode ? 'text-pink-400' : 'text-indigo-600'
      }`}>
        {icon}
      </div>
    </div>
    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>{label}</p>
  </div>
);

// --- Service Card Component ---
const HomeServiceCard = ({ icon, title, desc, darkMode }) => (
  <div className={`p-8 rounded-2xl border transition-all duration-300 group hover:scale-105 hover:shadow-2xl cursor-pointer ${
    darkMode 
      ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-pink-500/50' 
      : 'bg-white border-slate-100 hover:border-indigo-300 hover:shadow-indigo-100'
  }`}>
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${
      darkMode 
        ? 'bg-slate-700 text-indigo-400 group-hover:bg-pink-500 group-hover:text-white' 
        : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
    }`}>
      {icon}
    </div>
    <h4 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
      darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
    }`}>
      {title}
    </h4>
    <p className={`leading-relaxed transition-colors duration-300 ${
      darkMode ? 'text-slate-400' : 'text-slate-600'
    }`}>
      {desc}
    </p>
  </div>
);

// --- Explore Card Component ---
const ExploreCard = ({ title, description, icon, darkMode }) => (
  <div className={`p-6 rounded-2xl border transition-all duration-300 group hover:scale-105 hover:shadow-xl cursor-pointer ${
    darkMode 
      ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-pink-500' 
      : 'bg-slate-50 border-slate-100 hover:border-indigo-300 hover:shadow-indigo-100'
  }`}>
    <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 ${
      darkMode 
        ? 'bg-slate-700 text-indigo-400 group-hover:bg-pink-500 group-hover:text-white' 
        : 'bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
    }`}>
      {icon}
    </div>
    <h3 className={`font-bold text-lg mb-2 transition-colors duration-300 ${
      darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
    }`}>
      {title}
    </h3>
    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
      {description}
    </p>
  </div>
);

export default Home;