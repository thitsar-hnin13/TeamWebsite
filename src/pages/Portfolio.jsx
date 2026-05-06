// src/pages/Portfolio.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, Github, Code, Layout, Smartphone, 
  Sparkles, TrendingUp, Award, Users, Star, 
  ChevronRight, Filter, X, ZoomIn
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import api from '../api/api';
import endpoints from '../api/endpoints';
import HOST from '../api/host';

const Portfolio = () => {
  const { darkMode } = useTheme();
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch projects from backend
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const response = await api.get(endpoints.portfolio.projects);
        setProjects(response.data);
        // Simulate minimum loading time for better UX
        setTimeout(() => setLoading(false), 800);
      } catch (error) {
        console.error("Error fetching projects:", error);
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Scroll to top when filter changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [filter]);

  // Filter logic
  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  // Team members data (you can replace with API later)
  const teamMembers = [
    { name: 'Mg Kyaw Swar', role: 'Lead Developer', avatar: null, social: { github: '#', linkedin: '#' } },
    { name: 'Daw Hla Hla', role: 'UI/UX Designer', avatar: null, social: { dribbble: '#', behance: '#' } },
    { name: 'U Aung Min', role: 'Project Manager', avatar: null, social: { linkedin: '#', twitter: '#' } },
    { name: 'Ma Su Su', role: 'Frontend Developer', avatar: null, social: { github: '#', linkedin: '#' } },
  ];

  const openModal = (project) => {
    setSelectedProject(project);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  // Custom loading animation
  if (loading) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 ${
        darkMode ? 'bg-slate-900' : 'bg-slate-50'
      }`}>
        <div className="relative">
          {/* Animated loading circles */}
          <div className="w-20 h-20 border-4 border-indigo-200 dark:border-indigo-800 rounded-full animate-pulse"></div>
          <div className="absolute top-0 left-0 w-20 h-20 border-4 border-indigo-600 dark:border-indigo-400 rounded-full animate-spin border-t-transparent"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Code className="w-6 h-6 text-indigo-600 dark:text-indigo-400 animate-bounce" />
          </div>
        </div>
        <p className={`mt-6 text-lg font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Loading amazing projects...
        </p>
        <div className="flex gap-1 mt-2">
          {['.', '.', '.'].map((dot, i) => (
            <span key={i} className={`text-indigo-600 dark:text-indigo-400 animate-bounce`} style={{ animationDelay: `${i * 0.2}s` }}>
              {dot}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode ? 'bg-slate-900' : 'bg-slate-50'
    }`}>

      {/* Project Modal */}
      {showModal && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn" onClick={closeModal}>
          <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl transition-all duration-300 animate-scaleUp ${
            darkMode ? 'bg-slate-800' : 'bg-white'
          }`} onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 flex justify-between items-center p-4 border-b z-10">
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Project Details</h3>
              <button onClick={closeModal} className={`p-2 rounded-full transition-all hover:scale-110 ${
                darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
              }`}>
                <X size={24} />
              </button>
            </div>
            <div className="p-6">
              <img
                src={`${HOST}${selectedProject.image}`} 
                alt={selectedProject.title}
                className="w-full h-64 object-cover rounded-xl mb-6"
              />
              <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {selectedProject.title}
              </h2>
              <p className={`mb-6 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tech_stack?.split(',').map((tech, i) => (
                  <span key={i} className={`px-3 py-1 rounded-full text-xs font-medium ${
                    darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}>{tech.trim()}</span>
                ))}
              </div>
              <div className="flex gap-4">
                {selectedProject.live_link && (
                  <a href={selectedProject.live_link} target="_blank" rel="noreferrer" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    Live Demo
                  </a>
                )}
                {selectedProject.github_link && (
                  <a href={selectedProject.github_link} target="_blank" rel="noreferrer" className={`px-6 py-2 rounded-lg border transition ${
                    darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-300 text-slate-600 hover:bg-slate-100'
                  }`}>
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HEADER with Animation */}
      <section className={`py-20 text-center relative overflow-hidden transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'
      }`}>
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow ${
            darkMode ? 'bg-indigo-600/20' : 'bg-indigo-200/30'
          }`}></div>
          <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000 ${
            darkMode ? 'bg-pink-600/20' : 'bg-pink-200/30'
          }`}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
            <Sparkles className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-400'}`} />
            <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-indigo-400' : 'text-indigo-400'}`}>
              Our Work
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Our <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent animate-gradient">Portfolio</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-400'
          }`}>
            ကျွန်ုပ်တို့အဖွဲ့မှ အောင်မြင်စွာ ရေးဆွဲပေးခဲ့သော Project များဖြစ်ပါသည်။
          </p>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className={`py-12 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/30' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <PortfolioStatCard number={projects.length} label="Total Projects" icon={<Code />} darkMode={darkMode} />
            <PortfolioStatCard number="50+" label="Happy Clients" icon={<Users />} darkMode={darkMode} />
            <PortfolioStatCard number="100%" label="Satisfaction" icon={<Star />} darkMode={darkMode} />
            <PortfolioStatCard number="24/7" label="Support" icon={<TrendingUp />} darkMode={darkMode} />
          </div>
        </div>
      </section>

      {/* FILTER BUTTONS with Animation */}
      <section className={`py-10 border-b sticky top-16 z-20 shadow-sm transition-all duration-300 backdrop-blur-md ${
        darkMode 
          ? 'bg-slate-800/95 border-slate-700' 
          : 'bg-white/95 border-slate-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-3">
          {['All', 'Web', 'Mobile', 'System', 'AI/ML', 'Cloud'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 ${
                filter === cat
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
      </section>

      {/* PROJECTS GRID */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 animate-fadeIn">
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full mb-4 ${
              darkMode ? 'bg-slate-800' : 'bg-white'
            }`}>
              <Filter className={`w-5 h-5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>No projects found</span>
            </div>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              "{filter}" Category အတွက် Project များ မရှိသေးပါ။
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                darkMode={darkMode}
                HOST={HOST}
                index={index}
                onViewDetails={() => openModal(project)}
              />
            ))}
          </div>
        )}
      </section>

      {/* TEAM MEMBERS SECTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-slate-800/30' : 'bg-gradient-to-r from-indigo-50 to-pink-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4">
              <Users className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
              <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                Meet Our Team
              </span>
            </div>
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              The Creative Minds <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Behind the Magic</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              ကျွန်ုပ်တို့၏ အရည်အချင်းရှိသော အဖွဲ့ဝင်များနှင့် မိတ်ဆက်ပေးပါရစေ
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <TeamMemberCard key={idx} member={member} darkMode={darkMode} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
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
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PortfolioTestimonialCard 
              name="Michael Chen"
              role="CEO, TechStart"
              content="Amazing work! They delivered our project on time and exceeded our expectations."
              rating={5}
              darkMode={darkMode}
            />
            <PortfolioTestimonialCard 
              name="Sarah Johnson"
              role="Product Manager"
              content="Professional team with great communication skills. Highly recommended!"
              rating={5}
              darkMode={darkMode}
            />
            <PortfolioTestimonialCard 
              name="David Kim"
              role="Founder"
              content="The quality of their work is outstanding. Will definitely work with them again."
              rating={5}
              darkMode={darkMode}
            />
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className={`py-20 transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-r from-indigo-900 to-pink-900' : 'bg-gradient-to-r from-indigo-600 to-indigo-700'
      }`}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
            Ready to <span className="text-yellow-300">Start Your Project</span>?
          </h2>
          <p className={`text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto ${
            darkMode ? 'text-indigo-100' : 'text-indigo-100'
          }`}>
            ကျွန်ုပ်တို့နှင့် ဆွေးနွေးပြီး သင့်စိတ်ကူးကို လက်တွေ့အကောင်အထည်ဖော်လိုက်ပါ။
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
              Start Your Project Today
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link 
              to="/services" 
              className={`group px-10 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 border-2 flex items-center gap-2 ${
                darkMode 
                  ? 'border-white text-white hover:bg-white/10 hover:border-pink-400 hover:text-pink-400' 
                  : 'border-white text-white hover:bg-white/10'
              }`}
            >
              Explore Services
              <Sparkles className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Project Card Component with Enhanced Design ---
const ProjectCard = ({ project, darkMode, HOST, index, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);
  const delay = index * 100;

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Web': return <Code size={14} />;
      case 'Mobile': return <Smartphone size={14} />;
      case 'System': return <Layout size={14} />;
      default: return <Code size={14} />;
    }
  };

  return (
    <div 
      className={`rounded-2xl overflow-hidden border transition-all duration-500 group hover:scale-105 hover:shadow-2xl animate-fadeInUp cursor-pointer ${
        darkMode 
          ? 'bg-slate-800 border-slate-700 hover:border-pink-500/50' 
          : 'bg-white border-slate-100 hover:border-indigo-300'
      }`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onViewDetails}
    >
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-indigo-600 to-pink-600">
        <img
          src={`${HOST}${project.image}`}
          alt={project.title}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}></div>
        
        {/* Overlay Buttons */}
        <div className={`absolute inset-0 flex items-center justify-center gap-4 transition-all duration-500 ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}>
          {project.live_link && (
            <a 
              href={project.live_link} 
              target="_blank" 
              rel="noreferrer" 
              className="p-3 bg-white rounded-full text-indigo-600 hover:scale-110 transition-all hover:shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={20} />
            </a>
          )}
          {project.github_link && (
            <a 
              href={project.github_link} 
              target="_blank" 
              rel="noreferrer" 
              className="p-3 bg-white rounded-full text-slate-900 hover:scale-110 transition-all hover:shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={20} />
            </a>
          )}
          <button 
            className="p-3 bg-indigo-600 rounded-full text-white hover:scale-110 transition-all hover:shadow-lg"
            onClick={(e) => { e.stopPropagation(); onViewDetails(); }}
          >
            <ZoomIn size={20} />
          </button>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg transition-all duration-300 ${
            darkMode 
              ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white' 
              : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white'
          }`}>
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className={`flex items-center gap-2 font-bold text-xs uppercase tracking-widest mb-3 ${
          darkMode ? 'text-indigo-400' : 'text-indigo-600'
        }`}>
          {getCategoryIcon(project.category)}
          {project.category}
        </div>
        <h3 className={`text-xl font-bold mb-2 transition-colors duration-300 line-clamp-2 ${
          darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
        }`}>
          {project.title}
        </h3>
        <p className={`text-sm leading-relaxed mb-4 line-clamp-2 ${
          darkMode ? 'text-slate-400' : 'text-slate-500'
        }`}>
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tech_stack && project.tech_stack.split(',').slice(0, 3).map((t, i) => (
            <span 
              key={i} 
              className={`px-2 py-1 text-[9px] font-medium rounded-md transition-all ${
                darkMode 
                  ? 'bg-slate-700 text-slate-300 group-hover:bg-pink-600/20 group-hover:text-pink-400' 
                  : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600'
              }`}
            >
              {t.trim()}
            </span>
          ))}
          {project.tech_stack?.split(',').length > 3 && (
            <span className={`px-2 py-1 text-[9px] font-medium rounded-md ${
              darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-100 text-slate-500'
            }`}>
              +{project.tech_stack.split(',').length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Portfolio Stat Card ---
const PortfolioStatCard = ({ number, label, icon, darkMode }) => (
  <div className={`text-center p-6 rounded-2xl transition-all duration-500 hover:scale-105 group cursor-pointer ${
    darkMode ? 'bg-slate-800/50 hover:bg-slate-700' : 'bg-slate-50 hover:shadow-lg'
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

// --- Team Member Card ---
const TeamMemberCard = ({ member, darkMode, index }) => {
  const delay = index * 100;
  
  return (
    <div 
      className={`text-center p-6 rounded-2xl border transition-all duration-500 hover:scale-105 animate-fadeInUp group cursor-pointer ${
        darkMode 
          ? 'bg-slate-800 border-slate-700 hover:border-pink-500/50' 
          : 'bg-white border-slate-100 hover:border-indigo-300 hover:shadow-lg'
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden ring-4 transition-all duration-300 group-hover:ring-pink-500 ${
        darkMode ? 'ring-indigo-500/30' : 'ring-indigo-200'
      }`}>
        {member.avatar ? (
          <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
        ) : (
          <div className={`w-full h-full flex items-center justify-center text-3xl font-bold ${
            darkMode ? 'bg-slate-700 text-indigo-400' : 'bg-indigo-100 text-indigo-600'
          }`}>
            {member.name.charAt(0)}
          </div>
        )}
      </div>
      <h3 className={`font-bold text-lg mb-1 transition-colors duration-300 ${
        darkMode ? 'text-white group-hover:text-pink-400' : 'text-slate-900'
      }`}>{member.name}</h3>
      <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{member.role}</p>
      <div className="flex justify-center gap-3">
        {Object.entries(member.social).map(([platform, link]) => (
          <a key={platform} href={link} className={`transition-all duration-300 hover:scale-110 ${
            darkMode ? 'text-slate-500 hover:text-pink-400' : 'text-slate-400 hover:text-indigo-600'
          }`}>
            <Github size={16} />
          </a>
        ))}
      </div>
    </div>
  );
};

// --- Portfolio Testimonial Card ---
const PortfolioTestimonialCard = ({ name, role, content, rating, darkMode }) => (
  <div className={`p-6 rounded-2xl transition-all duration-500 hover:scale-105 group cursor-pointer ${
    darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-50 hover:shadow-lg'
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

export default Portfolio;