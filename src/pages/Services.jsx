// src/pages/Services.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, Smartphone, Layout, Database, ShieldCheck, 
  Search, Check, ArrowRight, Zap, Code, Sparkles, 
  TrendingUp, Award, Clock, Users, Star, Heart,
  Cloud, Cpu, Server, Lock, BarChart, MessageCircle,ChevronRight
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Services = () => {
  const { darkMode } = useTheme();
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className={`w-full transition-all duration-500 ${
      darkMode ? 'bg-slate-900' : 'bg-slate-50'
    }`}>
      
      {/* 1. HEADER SECTION with Animation */}
      <section className={`py-20 text-center relative overflow-hidden transition-all duration-500 ${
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full filter blur-3xl animate-pulse-slow animation-delay-1000">
            <div className={`w-full h-full rounded-full ${darkMode ? 'bg-purple-600/10' : 'bg-purple-200/20'}`}></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
            <Sparkles className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-400'}`} />
            <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-indigo-400' : 'text-indigo-400'}`}>
              What We Offer
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            ကျွန်ုပ်တို့၏ <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent animate-gradient">ဝန်ဆောင်မှုများ</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-400'
          }`}>
            သင့်လုပ်ငန်း အောင်မြင်မှုအတွက် လိုအပ်သော နည်းပညာရပ်များကို တစ်နေရာတည်းတွင် အစုံအလင် ဝန်ဆောင်မှုပေးနေပါသည်။
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className={`w-6 h-10 rounded-full border-2 flex justify-center ${
            darkMode ? 'border-slate-600' : 'border-slate-400'
          }`}>
            <div className={`w-1 h-2 rounded-full mt-2 animate-scroll ${
              darkMode ? 'bg-indigo-400' : 'bg-indigo-600'
            }`}></div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED SERVICES BADGES */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-3">
          {['Web Development', 'Mobile Apps', 'UI/UX Design', 'Cloud Solutions', 'AI Integration', 'Cyber Security'].map((service, idx) => (
            <span
              key={idx}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 cursor-pointer ${
                darkMode 
                  ? 'bg-slate-800 text-slate-300 hover:bg-gradient-to-r hover:from-pink-600 hover:to-indigo-600 hover:text-white' 
                  : 'bg-white text-slate-600 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700 hover:text-white shadow-sm'
              }`}
            >
              {service}
            </span>
          ))}
        </div>
      </section>

      {/* 3. CORE SERVICES LIST - Enhanced Cards */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceDetailCard 
            icon={<Globe size={32} />}
            title="Web Development"
            features={['Custom Business Websites', 'E-commerce Solutions', 'CMS Integration', 'PWA Development']}
            desc="React, Vue နဲ့ Django တို့ကို သုံးပြီး မြန်ဆန်လှပတဲ့ Website တွေ ဖန်တီးပေးပါတယ်။"
            darkMode={darkMode}
            index={0}
          />
          <ServiceDetailCard 
            icon={<Smartphone size={32} />}
            title="Mobile Applications"
            features={['iOS & Android Apps', 'React Native / Flutter', 'App Store Publishing', 'Ongoing Support']}
            desc="အသုံးပြုရ လွယ်ကူပြီး Performance ကောင်းမွန်တဲ့ Mobile App တွေကို ရေးဆွဲပေးပါတယ်။"
            darkMode={darkMode}
            index={1}
          />
          <ServiceDetailCard 
            icon={<Layout size={32} />}
            title="UI/UX Design"
            features={['User Research', 'Wireframing', 'Modern UI Design', 'Interactive Prototypes']}
            desc="သုံးစွဲသူတွေ သဘောကျမယ့် အမြင်လှပပြီး သပ်ရပ်တဲ့ Design တွေကို Figma နဲ့ ဖန်တီးပါတယ်။"
            darkMode={darkMode}
            index={2}
          />
          <ServiceDetailCard 
            icon={<Database size={32} />}
            title="Custom Software"
            features={['Inventory Systems', 'HR & Payroll Systems', 'POS Solutions', 'API Development']}
            desc="သင့်လုပ်ငန်းရဲ့ လိုအပ်ချက်နဲ့ အကိုက်ညီဆုံး Software များကို သီးသန့်ရေးဆွဲပေးပါတယ်။"
            darkMode={darkMode}
            index={3}
          />
          <ServiceDetailCard 
            icon={<Cloud size={32} />}
            title="Cloud Solutions"
            features={['AWS/Azure Deployment', 'Cloud Migration', 'Scalable Architecture', '24/7 Monitoring']}
            desc="ခေတ်မီ Cloud နည်းပညာများကို အသုံးပြုပြီး သင့် Application ကို လုံခြုံစိတ်ချရစွာ လွှင့်တင်ပေးပါတယ်။"
            darkMode={darkMode}
            index={4}
          />
          <ServiceDetailCard 
            icon={<ShieldCheck size={32} />}
            title="Maintenance & Security"
            features={['Server Monitoring', 'Data Backup', 'Security Patching', 'Bug Fixing']}
            desc="ရှိပြီးသား System များကို အမြဲအဆင်ပြေနေစေဖို့နဲ့ လုံခြုံရေးအတွက် တာဝန်ယူပေးပါတယ်။"
            darkMode={darkMode}
            index={5}
          />
        </div>
      </section>

      {/* 4. STATS SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/50' : 'bg-gradient-to-r from-indigo-50 to-pink-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Our Impact in Numbers
            </h2>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              ကျွန်ုပ်တို့၏ အောင်မြင်မှုအချို့
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard number="500+" label="Projects Delivered" icon={<Code />} darkMode={darkMode} />
            <StatCard number="200+" label="Happy Clients" icon={<Users />} darkMode={darkMode} />
            <StatCard number="50+" label="Expert Team" icon={<Award />} darkMode={darkMode} />
            <StatCard number="24/7" label="Support Available" icon={<Clock />} darkMode={darkMode} />
          </div>
        </div>
      </section>

      {/* 5. PRICING PLANS - Enhanced */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4">
            <Zap className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
            <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
              Flexible Plans
            </span>
          </div>
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-black mb-4 ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Choose Your <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Perfect Plan</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            သင့်အတွက် အသင့်တော်ဆုံး ပက်ကေ့ချ်ကို ရွေးချယ်ပါ
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <PricingCard 
            name="Starter" 
            price="3 Lakhs" 
            period="one-time"
            desc="Perfect for Small Businesses"
            features={['5 Pages Website', 'Responsive Design', '1 Year Support', 'Free Domain', 'Basic SEO']}
            darkMode={darkMode}
          />
          <PricingCard 
            name="Professional" 
            price="8 Lakhs" 
            period="one-time"
            desc="Best for Growing Startups"
            featured={true}
            features={['Unlimited Pages', 'E-commerce Ready', 'Admin Dashboard', 'Advanced SEO', 'Speed Optimization', 'Priority Support']}
            darkMode={darkMode}
          />
          <PricingCard 
            name="Enterprise" 
            price="Custom" 
            period="contact us"
            desc="For Large Organizations"
            features={['Custom Software', 'Mobile App Included', 'High Security', '24/7 Dedicated Support', 'API Access', 'SLA Agreement']}
            darkMode={darkMode}
          />
        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/30' : 'bg-slate-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Why <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Choose Us?</span>
            </h2>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              ကျွန်ုပ်တို့နဲ့ လက်တွဲတဲ့အခါ ရရှိမယ့် အကျိုးကျေးဇူးများ
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <WhyChooseCard 
              icon={<Star />}
              title="Quality Assurance"
              description="အရည်အသွေးပြည့်မီသော Code များနှင့် စေ့စပ်သေချာမှု"
              darkMode={darkMode}
            />
            <WhyChooseCard 
              icon={<Clock />}
              title="On-Time Delivery"
              description="သတ်မှတ်ရက်အတိုင်း အချိန်မှန် ပို့ဆောင်ပေးမှု"
              darkMode={darkMode}
            />
            <WhyChooseCard 
              icon={<Heart />}
              title="Dedicated Support"
              description="၂၄/၇ ဖောက်သည်အကူအညီပေးရေးဝန်ဆောင်မှု"
              darkMode={darkMode}
            />
            <WhyChooseCard 
              icon={<TrendingUp />}
              title="Best Value"
              description="သင့်တင့်မျှတသော ဈေးနှုန်းနှင့် အရည်အသွေးမြင့် ဝန်ဆောင်မှု"
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              What Our <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              ကျွန်ုပ်တို့နဲ့ လက်တွဲခဲ့တဲ့ ဖောက်သည်များ၏ ထင်မြင်ချက်
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TestimonialCard 
              name="Mg Kyaw Swar"
              role="CEO, Tech Solutions"
              content="Lwal Kuu ရဲ့ ဝန်ဆောင်မှုက ကျွန်တော်တို့ မျှော်လင့်ထားတာထက် ပိုကောင်းပါတယ်။ အချိန်မှန်ပို့ပေးတယ်၊ အရည်အသွေးလည်း ထိပ်တန်းပါ။"
              rating={5}
              darkMode={darkMode}
            />
            <TestimonialCard 
              name="Daw Hla Hla"
              role="Founder, Fashion Store"
              content="သူတို့ရဲ့ E-commerce Website က ကျွန်မရဲ့ ရောင်းအားကို ၂ ဆ တိုးစေပါတယ်။ ကျေးဇူးအများကြီးတင်ပါတယ်။"
              rating={5}
              darkMode={darkMode}
            />
            <TestimonialCard 
              name="U Aung Min"
              role="CTO, FinTech Startup"
              content="Professional team ပါ။ ကျွန်တော်တို့ရဲ့ complex requirements တွေကို ကောင်းကောင်းဖြေရှင်းပေးနိုင်တယ်။"
              rating={5}
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/30' : 'bg-slate-50'
      }`}>
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Frequently Asked <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Questions</span>
            </h2>
          </div>
          <div className="space-y-4">
            <FAQItem 
              question="ဘယ်လို စတင်လုပ်ဆောင်ရမလဲ?"
              answer="ကျွန်ုပ်တို့နဲ့ ဆက်သွယ်ပြီး သင့်ရဲ့ Project Idea ကို ဆွေးနွေးနိုင်ပါတယ်။ ပြီးရင် Quote နဲ့ Timeline ကို ပေးအပ်ပါမယ်။"
              darkMode={darkMode}
            />
            <FAQItem 
              question="Project ပြီးရင် Support ရနိုင်လား?"
              answer="ရပါတယ်။ Project ပြီးပါက ၁ လ အခမဲ့ Support နဲ့ ၃ လ Warranty ပေးအပ်ပါတယ်။"
              darkMode={darkMode}
            />
            <FAQItem 
              question="ဈေးနှုန်းကို ညှိနှိုင်းလို့ရလား?"
              answer="ရပါတယ်။ Project ရဲ့ Scope နဲ့ Complexity ပေါ်မူတည်ပြီး သင့်တော်တဲ့ ဈေးနှုန်းကို ဆွေးနွေးနိုင်ပါတယ်။"
              darkMode={darkMode}
            />
            <FAQItem 
              question="ဘယ်နည်းပညာတွေ သုံးပါသလဲ?"
              answer="React, Next.js, Vue, Node.js, Django, Laravel, Flutter, React Native, AWS, Azure စတဲ့ ခေတ်မီနည်းပညာများကို အသုံးပြုပါတယ်။"
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-r from-indigo-900 to-pink-900' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
      }`}>
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
            Ready to <span className="text-yellow-300">Get Started</span>?
          </h2>
          <p className={`text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto ${
            darkMode ? 'text-indigo-100' : 'text-indigo-100'
          }`}>
            သင့်လုပ်ငန်းကို နောက်တစ်ဆင့်တက်ဖို့ အခွင့်အရေးကို လက်မလွတ်ပါစေနဲ့။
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
              Get Free Consultation
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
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

// --- Service Detail Card with Animation ---
const ServiceDetailCard = ({ icon, title, desc, features, darkMode, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const delay = index * 100;
  
  return (
    <div 
      className={`p-8 rounded-2xl border transition-all duration-500 group hover:scale-105 hover:shadow-2xl animate-fadeInUp ${
        darkMode 
          ? 'bg-slate-800 border-slate-700 hover:border-pink-500/50 hover:bg-slate-700/80' 
          : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-indigo-100'
      }`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`mb-6 w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${
        darkMode 
          ? 'bg-slate-700 text-indigo-400 group-hover:bg-gradient-to-r group-hover:from-pink-600 group-hover:to-indigo-600 group-hover:text-white' 
          : 'bg-indigo-50 text-indigo-600 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-indigo-700 group-hover:text-white'
      }`}>
        {icon}
      </div>
      <h3 className={`text-2xl font-bold mb-4 transition-colors duration-300 ${
        darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
      }`}>
        {title}
      </h3>
      <p className={`mb-6 leading-relaxed transition-colors duration-300 ${
        darkMode ? 'text-slate-400' : 'text-slate-600'
      }`}>
        {desc}
      </p>
      <ul className="space-y-3">
        {features.map((f, i) => (
          <li key={i} className={`flex items-center text-sm transition-all duration-300 ${
            isHovered ? 'translate-x-1' : ''
          }`}>
            <Check size={16} className="text-green-500 mr-2 flex-shrink-0" /> 
            <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// --- Pricing Card ---
const PricingCard = ({ name, price, period, desc, features, featured = false, darkMode }) => (
  <div className={`p-8 rounded-3xl border-2 transition-all duration-500 hover:scale-105 ${
    featured 
      ? `border-gradient-to-r from-indigo-600 to-pink-600 shadow-2xl z-10 ${darkMode ? 'bg-slate-800' : 'bg-white'} relative overflow-hidden` 
      : darkMode 
        ? 'border-slate-700 bg-slate-800/50 hover:border-pink-500/50' 
        : 'border-slate-100 bg-slate-50 hover:border-indigo-300'
  }`}>
    {featured && (
      <>
        <div className="absolute top-0 right-0">
          <div className={`px-3 py-1 rounded-bl-2xl text-xs font-bold ${
            darkMode ? 'bg-gradient-to-r from-pink-600 to-indigo-600' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
          } text-white`}>
            MOST POPULAR
          </div>
        </div>
        <div className="absolute -top-10 -right-10 w-20 h-20 rounded-full blur-2xl bg-gradient-to-r from-indigo-600 to-pink-600 opacity-30"></div>
      </>
    )}
    <h4 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{name}</h4>
    <div className="mb-2">
      <span className={`text-4xl font-black ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>{price}</span>
      {period !== 'contact us' && <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}> MMK</span>}
    </div>
    <p className={`text-xs mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{period === 'contact us' ? 'Contact for pricing' : period}</p>
    <p className={`text-sm mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{desc}</p>
    <ul className="text-left space-y-3 mb-8">
      {features.map((f, i) => (
        <li key={i} className={`flex items-center gap-2 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          <Check size={14} className="text-green-500 flex-shrink-0" />
          {f}
        </li>
      ))}
    </ul>
    <Link 
      to="/contact" 
      className={`block w-full py-3 rounded-xl font-bold text-center transition-all duration-300 hover:scale-105 ${
        featured 
          ? darkMode
            ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-pink-500/30'
            : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-lg hover:shadow-indigo-300'
          : darkMode
            ? 'bg-slate-700 border border-indigo-600 text-indigo-400 hover:bg-slate-600'
            : 'bg-white border border-indigo-600 text-indigo-600 hover:bg-indigo-50'
      }`}
    >
      Get Started
    </Link>
  </div>
);

// --- Stat Card ---
const StatCard = ({ number, label, icon, darkMode }) => (
  <div className={`text-center p-6 rounded-2xl transition-all duration-500 hover:scale-105 group cursor-pointer ${
    darkMode ? 'bg-slate-800/50 hover:bg-slate-700' : 'bg-white hover:shadow-lg'
  }`}>
    <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 ${
      darkMode ? 'bg-slate-700 text-indigo-400 group-hover:bg-pink-600 group-hover:text-white' : 'bg-indigo-100 text-indigo-600'
    }`}>
      {icon}
    </div>
    <div className={`text-3xl font-black mb-1 transition-colors duration-300 ${
      darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
    }`}>{number}</div>
    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{label}</p>
  </div>
);

// --- Why Choose Card ---
const WhyChooseCard = ({ icon, title, description, darkMode }) => (
  <div className={`p-6 rounded-2xl text-center transition-all duration-500 hover:scale-105 group cursor-pointer ${
    darkMode ? 'bg-slate-800/50 hover:bg-slate-700' : 'bg-white hover:shadow-lg'
  }`}>
    <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110 ${
      darkMode ? 'bg-slate-700 text-indigo-400 group-hover:bg-pink-600 group-hover:text-white' : 'bg-indigo-100 text-indigo-600'
    }`}>
      {icon}
    </div>
    <h3 className={`font-bold text-lg mb-2 transition-colors duration-300 ${
      darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
    }`}>{title}</h3>
    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>
  </div>
);

// --- Testimonial Card ---
const TestimonialCard = ({ name, role, content, rating, darkMode }) => (
  <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 ${
    darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:shadow-lg'
  }`}>
    <div className="flex gap-1 mb-4">
      {[...Array(rating)].map((_, i) => (
        <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
      ))}
    </div>
    <p className={`text-sm leading-relaxed mb-4 italic ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
      "{content}"
    </p>
    <div className="flex items-center gap-3">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
        darkMode ? 'bg-gradient-to-r from-pink-600 to-indigo-600' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
      }`}>
        <span className="text-white font-bold text-sm">{name.charAt(0)}</span>
      </div>
      <div>
        <h4 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{name}</h4>
        <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{role}</p>
      </div>
    </div>
  </div>
);

// --- FAQ Item ---
const FAQItem = ({ question, answer, darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className={`rounded-xl border transition-all duration-300 ${
      darkMode ? 'border-slate-700 hover:border-pink-500/50' : 'border-slate-200 hover:border-indigo-300'
    }`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex justify-between items-center"
      >
        <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{question}</span>
        <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''} ${
          darkMode ? 'text-pink-400' : 'text-indigo-600'
        }`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-40' : 'max-h-0'}`}>
        <p className={`px-6 pb-4 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{answer}</p>
      </div>
    </div>
  );
};

export default Services;