// src/pages/Team.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Github, Linkedin, Mail, ChevronRight, Sparkles, 
  TrendingUp, Award, Heart, Users, Star, Code2,
  Twitter, Instagram, Globe, Briefcase, Coffee,
  Zap, MessageCircle, Shield, Target, Clock
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import api from '../api/api';
import endpoints from '../api/endpoints';
import HOST from '../api/host';

const Team = () => {
  const { darkMode } = useTheme();
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);
        const response = await api.get(endpoints.portfolio.team);
        setTeamMembers(response.data);
        setTimeout(() => setLoading(false), 800);
      } catch (error) {
        console.error("Error fetching team data:", error);
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  // Team statistics
  const teamStats = [
    { number: "15+", label: "Expert Members", icon: <Users />, color: "from-indigo-500 to-blue-500" },
    { number: "50+", label: "Projects Done", icon: <Code2 />, color: "from-purple-500 to-pink-500" },
    { number: "100%", label: "Client Happy", icon: <Star />, color: "from-yellow-500 to-orange-500" },
    { number: "24/7", label: "Support", icon: <Clock />, color: "from-green-500 to-teal-500" },
  ];

  // Company values
  const companyValues = [
    { icon: <Heart />, title: "Passion", desc: "Love what we do", color: "from-red-500 to-pink-500" },
    { icon: <Target />, title: "Precision", desc: "Attention to detail", color: "from-indigo-500 to-purple-500" },
    { icon: <Zap />, title: "Speed", desc: "Fast delivery", color: "from-yellow-500 to-orange-500" },
    { icon: <Shield />, title: "Security", desc: "Data protection", color: "from-green-500 to-emerald-500" },
  ];

  // Categories for filtering
  const categories = ['All', 'Frontend', 'Backend', 'Design', 'Management'];

  const filteredMembers = selectedCategory === 'All' 
    ? teamMembers 
    : teamMembers.filter(m => m.role?.includes(selectedCategory));

  if (loading) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="relative">
          <div className="w-20 h-20 border-4 border-indigo-200 dark:border-indigo-800 rounded-full animate-pulse"></div>
          <div className="absolute top-0 left-0 w-20 h-20 border-4 border-indigo-600 dark:border-indigo-400 rounded-full animate-spin border-t-transparent"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-bounce" />
          </div>
        </div>
        <p className={`mt-6 text-lg font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Meet our amazing team...
        </p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode ? 'bg-slate-900' : 'bg-white'
    }`}>
      
      {/* 1. HEADER SECTION with Animation */}
      <section className={`py-24 text-center relative overflow-hidden transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
      }`}>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow ${
            darkMode ? 'bg-indigo-600/20' : 'bg-indigo-200/30'
          }`}></div>
          <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000 ${
            darkMode ? 'bg-pink-600/20' : 'bg-pink-200/30'
          }`}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
            <Users className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-400'}`} />
            <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-indigo-400' : 'text-indigo-400'}`}>
              Our Team
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Meet the <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent animate-gradient">Creative Minds</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-400'
          }`}>
            နည်းပညာနယ်ပယ်တွင် အတွေ့အကြုံရှိပြီး ကျွမ်းကျင်သော Developer များနှင့် Designer များ စုစည်းထားပါသည်။
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className={`w-6 h-10 rounded-full border-2 flex justify-center ${
            darkMode ? 'border-slate-600' : 'border-slate-400'
          }`}>
            <div className={`w-1 h-2 rounded-full mt-2 animate-scroll ${
              darkMode ? 'bg-pink-400' : 'bg-indigo-400'
            }`}></div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className={`py-16 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/30' : 'bg-gradient-to-r from-indigo-50 to-pink-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {teamStats.map((stat, idx) => (
              <TeamStatCard key={idx} stat={stat} darkMode={darkMode} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. FILTER BUTTONS */}
      <section className={`py-10 sticky top-16 z-20 transition-all duration-300 backdrop-blur-md ${
        darkMode ? 'bg-slate-800/95' : 'bg-white/95'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 ${
                  selectedCategory === cat
                    ? darkMode
                      ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white shadow-lg shadow-pink-500/30'
                      : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-300'
                    : darkMode
                      ? 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-pink-400'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-indigo-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPANY VALUES SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/20' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Our <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Core Values</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              ကျွန်ုပ်တို့ရဲ့ လုပ်ငန်းလမ်းညွှန်ချက်များ
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companyValues.map((value, idx) => (
              <ValueCard key={idx} value={value} darkMode={darkMode} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEAM GRID */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        {filteredMembers.length === 0 ? (
          <div className="text-center py-20 animate-fadeIn">
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full mb-4 ${
              darkMode ? 'bg-slate-800' : 'bg-slate-100'
            }`}>
              <Users className={`w-5 h-5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>No members found</span>
            </div>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              "{selectedCategory}" category တွင် အဖွဲ့ဝင်များ မရှိသေးပါ။
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredMembers.map((member, index) => (
              <TeamCard 
                key={member.id} 
                member={member} 
                darkMode={darkMode}
                HOST={HOST}
                index={index}
              />
            ))}
          </div>
        )}
      </section>

      {/* 6. CULTURE SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-r from-indigo-900/30 to-pink-900/30' : 'bg-gradient-to-r from-indigo-50 to-pink-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4">
                <Coffee className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
                <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                  Our Culture
                </span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-black mb-6 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                A Place Where <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Ideas Grow</span>
              </h2>
              <p className={`text-lg leading-relaxed mb-8 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                ကျွန်ုပ်တို့သည် ဆန်းသစ်တီထွင်မှု၊ အရည်အသွေးနှင့် ဖောက်သည်စိတ်ကျေနပ်မှုကို အဓိကထားသော 
                Developer များနှင့် Designer များ၏ အဖွဲ့ဖြစ်ပါသည်။ အတူတကွ လက်တွဲလုပ်ဆောင်ခြင်းဖြင့် 
                အံ့ဖွယ်ရာ ဒစ်ဂျစ်တယ်ထုတ်ကုန်များကို ဖန်တီးနေပါသည်။
              </p>
              <Link
                to="/contact"
                className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white hover:shadow-xl hover:shadow-pink-500/30' 
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-xl hover:shadow-indigo-300'
                }`}
              >
                Join Our Team
                <TrendingUp className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div className={`relative group rounded-3xl overflow-hidden transition-all duration-500 hover:scale-105 ${
                darkMode ? 'shadow-xl shadow-indigo-500/20' : 'shadow-xl shadow-indigo-200'
              }`}>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-all duration-500"></div>
                <div className={`p-8 backdrop-blur-sm border rounded-3xl ${
                  darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white/50 border-slate-200'
                }`}>
                  <div className="grid grid-cols-2 gap-4">
                    {['Innovation', 'Quality', 'Speed', 'Support'].map((item, i) => (
                      <div key={i} className={`p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 cursor-pointer ${
                        darkMode 
                          ? 'bg-slate-700 hover:bg-pink-600' 
                          : 'bg-indigo-100 hover:bg-indigo-600'
                      }`}>
                        <Zap className={`w-6 h-6 mx-auto mb-2 transition-colors duration-300 ${
                          darkMode ? 'text-yellow-400 group-hover:text-white' : 'text-indigo-600 group-hover:text-white'
                        }`} />
                        <p className={`text-sm font-bold transition-colors duration-300 ${
                          darkMode ? 'text-white' : 'text-slate-700 group-hover:text-white'
                        }`}>{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className={`py-24 transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-r from-indigo-900 to-pink-900' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
      }`}>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
            Ready to <span className="text-yellow-300">Join Our Journey</span>?
          </h2>
          <p className={`text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto ${
            darkMode ? 'text-indigo-100' : 'text-indigo-100'
          }`}>
            သင်သည် အရည်အချင်းရှိသော Developer တစ်ဦးဖြစ်ပါက ကျွန်ုပ်တို့၏အဖွဲ့ထဲသို့ ဖိတ်ခေါ်ပါသည်။
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              to="/contact" 
              className={`group px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-xl ${
                darkMode 
                  ? 'bg-white text-indigo-900 hover:bg-pink-100 hover:text-pink-600 hover:shadow-pink-500/30' 
                  : 'bg-white text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              Apply for Jobs
              <Briefcase className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link 
              to="/portfolio" 
              className={`group px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 flex items-center gap-2 ${
                darkMode 
                  ? 'border-white text-white hover:bg-white/10 hover:border-pink-400 hover:text-pink-400' 
                  : 'border-white text-white hover:bg-white/10'
              }`}
            >
              View Our Work
              <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Team Stat Card ---
const TeamStatCard = ({ stat, darkMode, index }) => {
  const delay = index * 100;
  
  return (
    <div className={`text-center p-6 rounded-2xl transition-all duration-500 hover:scale-105 group cursor-pointer animate-fadeInUp ${
      darkMode ? 'bg-slate-800/50 hover:bg-slate-700' : 'bg-white hover:shadow-lg'
    }`} style={{ animationDelay: `${delay}ms` }}>
      <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 bg-gradient-to-r ${stat.color}`}>
        <div className="text-white">{stat.icon}</div>
      </div>
      <div className={`text-3xl font-black mb-1 transition-colors duration-300 ${
        darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
      }`}>{stat.number}</div>
      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
    </div>
  );
};

// --- Value Card ---
const ValueCard = ({ value, darkMode, index }) => {
  const delay = index * 100;
  
  return (
    <div className={`text-center p-6 rounded-2xl transition-all duration-500 hover:scale-105 group cursor-pointer animate-fadeInUp ${
      darkMode ? 'bg-slate-800/50 hover:bg-slate-700' : 'bg-white hover:shadow-lg'
    }`} style={{ animationDelay: `${delay}ms` }}>
      <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 bg-gradient-to-r ${value.color}`}>
        <div className="text-white">{value.icon}</div>
      </div>
      <h3 className={`font-bold text-lg mb-2 transition-colors duration-300 ${
        darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
      }`}>{value.title}</h3>
      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{value.desc}</p>
    </div>
  );
};

// --- Team Card Component (Enhanced) ---
const TeamCard = ({ member, darkMode, HOST, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const delay = index * 100;
  
  const imageUrl = member.image?.startsWith('http') 
    ? member.image 
    : `${HOST}${member.image}`;

  return (
    <div 
      className={`border rounded-2xl overflow-hidden transition-all duration-500 group hover:scale-105 hover:shadow-2xl animate-fadeInUp cursor-pointer ${
        darkMode 
          ? 'bg-slate-800 border-slate-700 hover:border-pink-500/50' 
          : 'bg-white border-slate-200 hover:border-indigo-300'
      }`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-gradient-to-br from-indigo-600 to-pink-600">
        <img
          src={imageUrl}
          alt={member.name}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}></div>
        
        {/* Social Overlay */}
        <div className={`absolute bottom-0 left-0 right-0 p-6 flex justify-center gap-4 transition-all duration-500 ${
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}>
          {member.github_link && (
            <SocialBtn Icon={Github} link={member.github_link} darkMode={darkMode} />
          )}
          {member.linkedin_link && (
            <SocialBtn Icon={Linkedin} link={member.linkedin_link} darkMode={darkMode} />
          )}
          {member.twitter_link && (
            <SocialBtn Icon={Twitter} link={member.twitter_link} darkMode={darkMode} />
          )}
          {member.email && (
            <SocialBtn Icon={Mail} link={`mailto:${member.email}`} darkMode={darkMode} />
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg ${
            darkMode 
              ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white' 
              : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white'
          }`}>
            {member.role?.split(' ')[0] || "Member"}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 text-center">
        <h3 className={`text-xl font-bold mb-1 transition-colors duration-300 ${
          darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
        }`}>
          {member.name}
        </h3>
        <p className="text-indigo-600 font-bold text-xs uppercase tracking-widest mb-3">
          {member.role}
        </p>
        <div className={`h-px w-12 mx-auto mb-4 transition-all duration-300 group-hover:w-24 ${
          darkMode ? 'bg-slate-700 group-hover:bg-pink-500' : 'bg-indigo-200 group-hover:bg-indigo-600'
        }`}></div>

        <p className={`text-sm mb-6 leading-relaxed italic line-clamp-3 ${
          darkMode ? 'text-slate-400' : 'text-slate-500'
        }`}>
          "{member.bio}"
        </p>

        {/* Skills Badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {member.skills && member.skills.split(',').slice(0, 3).map((skill, i) => (
            <span 
              key={i} 
              className={`px-3 py-1 text-[10px] font-medium rounded-full transition-all duration-300 ${
                darkMode 
                  ? 'bg-slate-700 text-slate-300 group-hover:bg-pink-600/20 group-hover:text-pink-400' 
                  : 'bg-slate-100 text-slate-600 group-hover:bg-indigo-100 group-hover:text-indigo-600'
              }`}
            >
              {skill.trim()}
            </span>
          ))}
          {member.skills?.split(',').length > 3 && (
            <span className={`px-3 py-1 text-[10px] font-medium rounded-full ${
              darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-500'
            }`}>
              +{member.skills.split(',').length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Social Button Component (Enhanced) ---
const SocialBtn = ({ Icon, link, darkMode }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noreferrer" 
    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${
      darkMode
        ? 'bg-white/20 text-white hover:bg-white hover:text-pink-600 backdrop-blur-md'
        : 'bg-white/30 text-white hover:bg-white hover:text-indigo-600 backdrop-blur-md'
    }`}
  >
    <Icon size={18} />
  </a>
);

export default Team;