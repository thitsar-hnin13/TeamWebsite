// src/pages/Contact.jsx
import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Send, Facebook, Linkedin, Github, Loader2, 
  Sparkles, Clock, MessageCircle, Award, Users, Star, ChevronRight,
  Twitter, Instagram, Youtube, Globe, Coffee, Headphones
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import api from '../api/api';
import endpoints from '../api/endpoints';

const Contact = () => {
  const { darkMode } = useTheme();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      const response = await api.post(endpoints.contact.submit, formData);
      
      if (response.status === 201 || response.status === 200) {
        setStatus({ type: 'success', msg: 'ကျေးဇူးတင်ပါတယ်။ မကြာမီ ပြန်လည်ဆက်သွယ်ပါမည်။' });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }
    } catch (error) {
      console.error("Contact Form Error:", error);
      setStatus({ 
        type: 'error', 
        msg: 'ခေတ္တချို့ယွင်းနေပါသည်။ နောက်မှ ပြန်လည်ကြိုးစားပေးပါ။' 
      });
    } finally {
      setLoading(false);
    }
  };

  // Contact stats
  const contactStats = [
    { number: "24/7", label: "Support Available", icon: <Headphones />, color: "from-green-500 to-emerald-500" },
    { number: "1h", label: "Response Time", icon: <Clock />, color: "from-blue-500 to-cyan-500" },
    { number: "100%", label: "Satisfaction", icon: <Star />, color: "from-yellow-500 to-orange-500" },
    { number: "50+", label: "Happy Clients", icon: <Users />, color: "from-purple-500 to-pink-500" },
  ];

  // Office locations
  const offices = [
    { city: "Yangon", address: "No.123, Tech Plaza, Kamayut Township", phone: "+95 9 123 456 789" },
    { city: "Mandalay", address: "No.456, Digital Hub, Chanmyathazi", phone: "+95 9 987 654 321" },
    { city: "Nay Pyi Taw", address: "No.789, IT Park, Zabuthiri", phone: "+95 9 456 789 123" },
  ];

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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full filter blur-3xl animate-pulse-slow animation-delay-1000">
            <div className={`w-full h-full rounded-full ${darkMode ? 'bg-purple-600/10' : 'bg-purple-200/20'}`}></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
            <MessageCircle className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-400'}`} />
            <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-indigo-400' : 'text-indigo-400'}`}>
              Let's Connect
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Get In <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent animate-gradient">Touch</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-400'
          }`}>
            သင့်မှာ Project Idea ရှိပါသလား? ကျွန်ုပ်တို့နှင့် ဆွေးနွေးတိုင်ပင်ရန် အောက်ပါ Form မှတစ်ဆင့် ဆက်သွယ်နိုင်ပါသည်။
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
            {contactStats.map((stat, idx) => (
              <ContactStatCard key={idx} stat={stat} darkMode={darkMode} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. MAIN CONTENT */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* LEFT SIDE - Contact Information */}
          <div className="space-y-10 animate-fadeInLeft">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4">
                <Sparkles className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
                <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                  Contact Info
                </span>
              </div>
              <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Let's Talk About <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Your Idea</span>
              </h2>
              <p className={`text-lg leading-relaxed ${
                darkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                ကျွန်ုပ်တို့၏ ရုံးခန်းသို့ လူကိုယ်တိုင်ဖြစ်စေ၊ ဖုန်း သို့မဟုတ် အီးမေးလ်ဖြင့်ဖြစ်စေ ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။
                အခမဲ့ Consultation ရယူလိုပါက အောက်ပါ Form ကို ဖြည့်သွင်းနိုင်ပါသည်။
              </p>
            </div>

            {/* Contact Details Cards */}
            <div className="space-y-4">
              <ContactInfoItem 
                icon={<Mail />} 
                title="Email Us" 
                detail="hello@lwalkuu.com"
                subDetail="support@lwalkuu.com"
                darkMode={darkMode}
              />
              <ContactInfoItem 
                icon={<Phone />} 
                title="Call Us" 
                detail="+95 9 123 456 789"
                subDetail="+95 9 987 654 321"
                darkMode={darkMode}
              />
              <ContactInfoItem 
                icon={<MapPin />} 
                title="Our Headquarters" 
                detail="No.123, Tech Plaza, Yangon, Myanmar"
                subDetail="Open: Mon-Fri, 9:00 AM - 6:00 PM"
                darkMode={darkMode}
              />
            </div>

            {/* Office Locations */}
            <div>
              <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <Globe className="w-5 h-5 text-indigo-600" />
                Our Offices
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {offices.map((office, idx) => (
                  <OfficeCard key={idx} office={office} darkMode={darkMode} index={idx} />
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <Users className="w-5 h-5 text-pink-500" />
                Follow Us
              </h3>
              <div className="flex flex-wrap gap-3">
                <SocialLink icon={<Facebook size={20} />} link="#" label="Facebook" darkMode={darkMode} />
                <SocialLink icon={<Twitter size={20} />} link="#" label="Twitter" darkMode={darkMode} />
                <SocialLink icon={<Linkedin size={20} />} link="#" label="LinkedIn" darkMode={darkMode} />
                <SocialLink icon={<Github size={20} />} link="#" label="GitHub" darkMode={darkMode} />
                <SocialLink icon={<Instagram size={20} />} link="#" label="Instagram" darkMode={darkMode} />
                <SocialLink icon={<Youtube size={20} />} link="#" label="YouTube" darkMode={darkMode} />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Contact Form */}
          <div className={`p-6 md:p-10 rounded-3xl shadow-2xl border transition-all duration-500 animate-fadeInRight ${
            darkMode 
              ? 'bg-slate-800 border-slate-700 shadow-slate-900/50' 
              : 'bg-white border-slate-100 shadow-slate-200/50'
          }`}>
            
            {/* Form Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4">
                <MessageCircle className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
                <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                  Send Message
                </span>
              </div>
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                We'd Love to Hear From You
              </h3>
              <p className={`mt-2 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Fill out the form and we'll get back to you within 24 hours
              </p>
            </div>

            {/* Success/Error Messages */}
            {status.msg && (
              <div className={`mb-6 p-4 rounded-xl text-sm font-bold animate-fadeIn ${
                status.type === 'success' 
                  ? darkMode ? 'bg-green-900/30 text-green-400 border border-green-500/30' : 'bg-green-50 text-green-600 border border-green-200'
                  : darkMode ? 'bg-red-900/30 text-red-400 border border-red-500/30' : 'bg-red-50 text-red-600 border border-red-200'
              }`}>
                {status.msg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className={`block text-sm font-bold mb-2 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Full Name *
                  </label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    required
                    className={`w-full px-5 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500 focus:border-pink-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500 focus:border-indigo-500'
                    }`}
                    placeholder="John Doe"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-bold mb-2 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    required
                    className={`w-full px-5 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                      darkMode 
                        ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500 focus:border-pink-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500 focus:border-indigo-500'
                    }`}
                    placeholder="john@example.com"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-bold mb-2 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  Subject *
                </label>
                <input 
                  type="text" 
                  value={formData.subject} 
                  required
                  className={`w-full px-5 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                    darkMode 
                      ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500 focus:border-pink-500'
                      : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="How can we help?"
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>

              <div>
                <label className={`block text-sm font-bold mb-2 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  Message *
                </label>
                <textarea 
                  rows="5" 
                  value={formData.message} 
                  required
                  className={`w-full px-5 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 resize-none ${
                    darkMode 
                      ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500 focus:border-pink-500'
                      : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500 focus:border-indigo-500'
                  }`}
                  placeholder="Tell us about your project..."
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className={`w-full py-4 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:scale-105 ${
                  loading 
                    ? 'bg-indigo-400 cursor-not-allowed' 
                    : darkMode
                      ? 'bg-gradient-to-r from-pink-600 to-indigo-600 hover:shadow-xl hover:shadow-pink-500/30'
                      : 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:shadow-xl hover:shadow-indigo-300'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <p className={`text-xs text-center mt-4 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                We respect your privacy. Your information will be kept confidential.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* 4. MAP SECTION */}
      <section className={`py-12 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/30' : 'bg-gradient-to-r from-indigo-50 to-pink-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className={`rounded-2xl overflow-hidden shadow-xl transition-all duration-500 hover:scale-[1.02] ${
            darkMode ? 'border border-slate-700' : 'border border-slate-200'
          }`}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3819.456789012345!2d96.12345678901234!3d16.800000000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30c1949e223e2f3f%3A0x8f5b5e5e5e5e5e5e!2sYangon%2C%20Myanmar!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location Map"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-r from-indigo-900 to-pink-900' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
      }`}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6">
            <Coffee className="w-4 h-4 text-yellow-300" />
            <span className="text-sm font-bold text-white uppercase tracking-wider">
              Let's Work Together
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            Ready to Start Your <span className="text-yellow-300">Next Project</span>?
          </h2>
          <p className="text-lg md:text-xl mb-8 leading-relaxed max-w-2xl mx-auto text-indigo-100">
            We're excited to hear about your ideas and help bring them to life.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a 
              href="tel:+959123456789" 
              className={`group px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 shadow-xl ${
                darkMode 
                  ? 'bg-white text-indigo-900 hover:bg-pink-100 hover:text-pink-600 hover:shadow-pink-500/30' 
                  : 'bg-white text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              <Phone size={20} />
              Call Us Now
            </a>
            <a 
              href="mailto:hello@lwalkuu.com" 
              className={`group px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 flex items-center gap-2 ${
                darkMode 
                  ? 'border-white text-white hover:bg-white/10 hover:border-pink-400 hover:text-pink-400' 
                  : 'border-white text-white hover:bg-white/10'
              }`}
            >
              <Mail size={20} />
              Email Us
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Contact Stat Card ---
const ContactStatCard = ({ stat, darkMode, index }) => {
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

// --- Contact Info Item (Enhanced) ---
const ContactInfoItem = ({ icon, title, detail, subDetail, darkMode }) => (
  <div className={`flex items-start gap-5 p-5 rounded-2xl border transition-all duration-300 hover:scale-105 group cursor-pointer ${
    darkMode 
      ? 'bg-slate-800/50 border-slate-700 hover:border-pink-500/50' 
      : 'bg-white border-slate-200 hover:border-indigo-300 hover:shadow-lg'
  }`}>
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${
      darkMode 
        ? 'bg-slate-700 text-indigo-400 group-hover:bg-pink-600 group-hover:text-white' 
        : 'bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white'
    }`}>
      {icon}
    </div>
    <div>
      <h4 className={`text-sm font-bold uppercase tracking-wider mb-1 ${
        darkMode ? 'text-slate-500 group-hover:text-pink-400' : 'text-slate-500'
      }`}>
        {title}
      </h4>
      <p className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{detail}</p>
      {subDetail && (
        <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{subDetail}</p>
      )}
    </div>
  </div>
);

// --- Office Card ---
const OfficeCard = ({ office, darkMode, index }) => {
  const delay = index * 100;
  
  return (
    <div className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 animate-fadeInUp ${
      darkMode 
        ? 'bg-slate-800/50 border-slate-700 hover:border-pink-500/50' 
        : 'bg-white border-slate-200 hover:border-indigo-300'
    }`} style={{ animationDelay: `${delay}ms` }}>
      <h4 className={`font-bold mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{office.city}</h4>
      <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{office.address}</p>
      <p className={`text-xs mt-2 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>{office.phone}</p>
    </div>
  );
};

// --- Social Link (Enhanced) ---
const SocialLink = ({ icon, link, label, darkMode }) => (
  <a 
    href={link} 
    target="_blank"
    rel="noopener noreferrer"
    className={`group flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 hover:scale-105 ${
      darkMode 
        ? 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-gradient-to-r hover:from-pink-600 hover:to-indigo-600 hover:text-white hover:border-transparent'
        : 'bg-white border-slate-200 text-slate-600 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700 hover:text-white hover:border-transparent'
    }`}
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </a>
);

export default Contact;