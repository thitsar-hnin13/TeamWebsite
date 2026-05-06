// src/pages/About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Code2, Rocket, Users, Award, Heart, GitBranch, Sparkles, TrendingUp, Zap } from 'lucide-react';

const About = () => {
  const { darkMode } = useTheme();

  return (
    <div className={`w-full transition-all duration-500 ${
      darkMode ? 'bg-slate-900' : 'bg-white'
    }`}>
      
      {/* HERO SECTION */}
      <section className={`pt-24 pb-20 relative overflow-hidden transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-[#0F172A] via-slate-800 to-[#0F172A]'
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

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center">
            <div className={`inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border text-sm font-bold tracking-wider animate-bounce-slow ${
              darkMode 
                ? 'bg-indigo-500/20 border-indigo-500/30 text-indigo-300' 
                : 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
            }`}>
              <Sparkles className="w-4 h-4" />
              WHO WE ARE
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              We Build <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent animate-gradient">Digital Excellence</span>
            </h1>
            <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-slate-400'
            }`}>
              Lwal Kuu Tech သည် မြန်မာနိုင်ငံရဲ့ ထိပ်တန်း ဆော့ဖ်ဝဲလ် ကုမ္ပဏီတစ်ခုဖြစ်ပြီး၊ 
              ဆန်းသစ်တီထွင်မှုနှင့် အရည်အသွေးကို အဓိကထား လုပ်ကိုင်လျက်ရှိပါသည်။
            </p>
          </div>
        </div>
      </section>

      {/* MISSION & VISION SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <MissionVisionCard 
              icon={<Rocket />}
              title="Our Mission"
              description="ဒစ်ဂျစ်တယ်နည်းပညာဖြင့် မြန်မာ့စီးပွားရေးကို မြှင့်တင်ရန်၊ အရည်အသွေးပြည့်ဝသော ဆော့ဖ်ဝဲလ်များကို သင့်တင့်သောဈေးနှုန်းဖြင့် ဖြန့်ဝေပေးရန်။"
              darkMode={darkMode}
            />
            <MissionVisionCard 
              icon={<Award />}
              title="Our Vision"
              description="အရှေ့တောင်အာရှရဲ့ ထိပ်တန်း ဒစ်ဂျစ်တယ် ဖြေရှင်းချက်ပေးသော ကုမ္ပဏီတစ်ခု ဖြစ်လာရန်၊ ဆန်းသစ်တီထွင်မှုနှင့် ဖောက်သည်စိတ်ကျေနပ်မှုကို အဓိကထားဆောင်ရွက်ရန်။"
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      {/* CORE VALUES SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/50' : 'bg-slate-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
              darkMode ? 'bg-pink-500/10' : 'bg-indigo-100'
            }`}>
              <Heart className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
              <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                What We Believe
              </span>
            </div>
            <h2 className={`text-3xl md:text-4xl lg:text-5xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Our Core Values
            </h2>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              ကျွန်ုပ်တို့ရဲ့ လုပ်ငန်းလမ်းညွှန်ချက်များ
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <ValueCard 
              icon={<Heart />}
              title="Customer First"
              description="ဖောက်သည်များ၏ လိုအပ်ချက်ကို ဦးစားပေးပြီး အကောင်းဆုံး ဝန်ဆောင်မှုပေးရန်"
              darkMode={darkMode}
            />
            <ValueCard 
              icon={<Code2 />}
              title="Quality Code"
              description="စနစ်တကျ၊ လုံခြုံပြီး ပြုပြင်ထိန်းသိမ်းရလွယ်ကူသော Code များရေးသားရန်"
              darkMode={darkMode}
            />
            <ValueCard 
              icon={<GitBranch />}
              title="Innovation"
              description="အမြဲတမ်း အသစ်သော နည်းပညာများကို လေ့လာသင်ယူပြီး တီထွင်ဆန်းသစ်ရန်"
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      {/* STATS SECTION with animations */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Our Achievements
            </h2>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              ကျွန်ုပ်တို့၏ အောင်မြင်မှုအချို့
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 text-center">
            <StatCard number="50+" label="Projects Completed" darkMode={darkMode} />
            <StatCard number="30+" label="Happy Clients" darkMode={darkMode} />
            <StatCard number="15+" label="Expert Team" darkMode={darkMode} />
            <StatCard number="4+" label="Years Experience" darkMode={darkMode} />
          </div>
        </div>
      </section>

      {/* TEAM / CULTURE SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/30' : 'bg-gradient-to-r from-indigo-50 to-pink-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
                darkMode ? 'bg-indigo-500/20' : 'bg-indigo-100'
              }`}>
                <Users className={`w-4 h-4 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} />
                <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  Our Culture
                </span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-black mb-6 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                We Are <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Family</span>
              </h2>
              <p className={`text-lg leading-relaxed mb-8 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                ကျွန်ုပ်တို့သည် ဆန်းသစ်တီထွင်မှု၊ အရည်အသွေးနှင့် ဖောက်သည်စိတ်ကျေနပ်မှုကို အဓိကထားသော 
                Developer များနှင့် Designer များ၏ အဖွဲ့ဖြစ်ပါသည်။ အတူတကွ လက်တွဲလုပ်ဆောင်ခြင်းဖြင့် 
                အံ့ဖွယ်ရာ ဒစ်ဂျစ်တယ်ထုတ်ကုန်များကို ဖန်တီးနေပါသည်။
              </p>
              <Link
                to="/team"
                className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white hover:shadow-xl hover:shadow-pink-500/30' 
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-xl hover:shadow-indigo-300'
                }`}
              >
                Meet Our Team
                <TrendingUp className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div className={`relative group`}>
                <div className={`absolute inset-0 rounded-3xl blur-2xl transition-all duration-500 group-hover:blur-3xl ${
                  darkMode ? 'bg-indigo-600/30' : 'bg-indigo-400/30'
                }`}></div>
                <div className={`relative rounded-3xl p-8 backdrop-blur-sm border transition-all duration-500 group-hover:scale-105 ${
                  darkMode 
                    ? 'bg-slate-800/50 border-slate-700' 
                    : 'bg-white/50 border-slate-200'
                }`}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105 ${
                      darkMode ? 'bg-slate-700 hover:bg-pink-600' : 'bg-indigo-100 hover:bg-indigo-600'
                    }`}>
                      <Zap className={`w-8 h-8 mx-auto mb-2 transition-colors duration-300 ${
                        darkMode ? 'text-yellow-400 group-hover:text-white' : 'text-indigo-600 group-hover:text-white'
                      }`} />
                      <p className={`text-sm font-bold transition-colors duration-300 ${
                        darkMode ? 'text-white' : 'text-slate-700 group-hover:text-white'
                      }`}>Fast Delivery</p>
                    </div>
                    <div className={`p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105 ${
                      darkMode ? 'bg-slate-700 hover:bg-pink-600' : 'bg-pink-100 hover:bg-indigo-600'
                    }`}>
                      <Code2 className={`w-8 h-8 mx-auto mb-2 transition-colors duration-300 ${
                        darkMode ? 'text-indigo-400 group-hover:text-white' : 'text-pink-600 group-hover:text-white'
                      }`} />
                      <p className={`text-sm font-bold transition-colors duration-300 ${
                        darkMode ? 'text-white' : 'text-slate-700 group-hover:text-white'
                      }`}>Clean Code</p>
                    </div>
                    <div className={`p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105 ${
                      darkMode ? 'bg-slate-700 hover:bg-pink-600' : 'bg-purple-100 hover:bg-indigo-600'
                    }`}>
                      <Users className={`w-8 h-8 mx-auto mb-2 transition-colors duration-300 ${
                        darkMode ? 'text-green-400 group-hover:text-white' : 'text-purple-600 group-hover:text-white'
                      }`} />
                      <p className={`text-sm font-bold transition-colors duration-300 ${
                        darkMode ? 'text-white' : 'text-slate-700 group-hover:text-white'
                      }`}>24/7 Support</p>
                    </div>
                    <div className={`p-6 rounded-2xl text-center transition-all duration-300 hover:scale-105 ${
                      darkMode ? 'bg-slate-700 hover:bg-pink-600' : 'bg-cyan-100 hover:bg-indigo-600'
                    }`}>
                      <Award className={`w-8 h-8 mx-auto mb-2 transition-colors duration-300 ${
                        darkMode ? 'text-yellow-400 group-hover:text-white' : 'text-cyan-600 group-hover:text-white'
                      }`} />
                      <p className={`text-sm font-bold transition-colors duration-300 ${
                        darkMode ? 'text-white' : 'text-slate-700 group-hover:text-white'
                      }`}>Best Quality</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-r from-indigo-900 to-pink-900' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
      }`}>
        <div className="max-w-5xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
            Ready to Build Something <span className="text-yellow-300">Great</span>?
          </h2>
          <p className={`text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto ${
            darkMode ? 'text-indigo-100' : 'text-indigo-100'
          }`}>
            ကျွန်ုပ်တို့နဲ့အတူ အံ့ဖွယ်ရာ ဒစ်ဂျစ်တယ် ထုတ်ကုန်များကို ဖန်တီးလိုက်ပါ။
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className={`group px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-xl ${
                darkMode 
                  ? 'bg-white text-indigo-900 hover:bg-pink-100 hover:text-pink-600 hover:shadow-pink-500/30' 
                  : 'bg-white text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              Start Your Project
              <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </Link>
            <Link
              to="/portfolio"
              className={`group px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 flex items-center gap-2 ${
                darkMode 
                  ? 'border-white text-white hover:bg-white/10 hover:border-pink-400 hover:text-pink-400' 
                  : 'border-white text-white hover:bg-white/10'
              }`}
            >
              View Our Work
              <TrendingUp className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper Component: Mission & Vision Card
const MissionVisionCard = ({ icon, title, description, darkMode }) => (
  <div className={`group p-8 lg:p-10 rounded-2xl border transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer ${
    darkMode 
      ? 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-pink-500/50 hover:shadow-pink-500/20' 
      : 'bg-slate-50 border-slate-100 hover:border-indigo-300 hover:shadow-indigo-100'
  }`}>
    <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${
      darkMode 
        ? 'bg-slate-700 text-indigo-400 group-hover:bg-pink-600 group-hover:text-white' 
        : 'bg-white text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
    }`}>
      {icon}
    </div>
    <h3 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
      darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
    }`}>
      {title}
    </h3>
    <p className={`leading-relaxed transition-colors duration-300 ${
      darkMode ? 'text-slate-400' : 'text-slate-600'
    }`}>
      {description}
    </p>
  </div>
);

// Helper Component: Value Card
const ValueCard = ({ icon, title, description, darkMode }) => (
  <div className={`group p-6 lg:p-8 rounded-2xl text-center border transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer ${
    darkMode 
      ? 'bg-slate-800 border-slate-700 hover:bg-slate-700/80 hover:border-pink-500 hover:shadow-pink-500/20' 
      : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-indigo-100'
  }`}>
    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110 ${
      darkMode 
        ? 'bg-slate-700 text-indigo-400 group-hover:bg-pink-600 group-hover:text-white' 
        : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
    }`}>
      {icon}
    </div>
    <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
      darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
    }`}>
      {title}
    </h3>
    <p className={`leading-relaxed transition-colors duration-300 ${
      darkMode ? 'text-slate-400' : 'text-slate-600'
    }`}>
      {description}
    </p>
  </div>
);

// Helper Component: Stat Card
const StatCard = ({ number, label, darkMode }) => (
  <div className="group cursor-pointer">
    <div className={`text-4xl md:text-5xl lg:text-6xl font-black mb-2 transition-all duration-500 group-hover:scale-110 ${
      darkMode ? 'text-indigo-400 group-hover:text-pink-400' : 'text-indigo-600 group-hover:text-indigo-700'
    }`}>
      {number}
    </div>
    <p className={`font-medium transition-colors duration-300 ${
      darkMode ? 'text-slate-400 group-hover:text-pink-400' : 'text-slate-500 group-hover:text-indigo-600'
    }`}>
      {label}
    </p>
  </div>
);

export default About;