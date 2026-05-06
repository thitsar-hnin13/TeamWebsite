// src/pages/Blog.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, Search, ChevronLeft, ChevronRight, Sparkles, BookOpen, Tag, TrendingUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import api from '../api/api';
import endpoints from '../api/endpoints';
import HOST from '../api/host';

const Blog = () => {
  const { darkMode } = useTheme();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;
  

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await api.get(endpoints.blog.posts);
        setPosts(response.data);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Search Filter Logic
  const filteredPosts = posts.filter(post =>
    post.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (post.category?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Pagination Logic
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        darkMode ? 'bg-slate-900' : 'bg-slate-50'
      }`}>
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode ? 'bg-slate-900' : 'bg-slate-50'
    }`}>
      
      {/* 1. Header Section with Animation */}
      <section className={`py-20 relative overflow-hidden transition-all duration-500 ${
        darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-[#0F172A] via-slate-800 to-[#0F172A]'
      }`}>
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow ${
            darkMode ? 'bg-indigo-600/20' : 'bg-indigo-200/30'
          }`}></div>
          <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000 ${
            darkMode ? 'bg-pink-600/20' : 'bg-pink-200/30'
          }`}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 animate-bounce-slow">
            <BookOpen className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-400'}`} />
            <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-indigo-400' : 'text-indigo-400'}`}>
              Our Blog
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Tech <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent animate-gradient">Insights</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${
            darkMode ? 'text-slate-300' : 'text-slate-400'
          }`}>
            နည်းပညာဆိုင်ရာ ဗဟုသုတများ၊ အတွေ့အကြုံများနှင့် ခေတ်မီ Tips & Tricks များကို ဖတ်ရှုလေ့လာနိုင်ပါသည်။
          </p>

          {/* Search Bar with Animation */}
          <div className="mt-10 max-w-md mx-auto relative group">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="ဆောင်းပါးများ ရှာဖွေရန်..."
              className={`w-full rounded-full py-4 px-12 focus:outline-none focus:ring-2 transition-all duration-300 group-hover:scale-105 ${
                darkMode 
                  ? 'bg-slate-700 border border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500 focus:border-pink-500'
                  : 'bg-slate-800 border border-slate-700 text-white placeholder:text-slate-400 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
            />
            <Search className={`absolute left-4 top-4 transition-all duration-300 group-hover:scale-110 ${
              darkMode ? 'text-slate-400 group-hover:text-pink-400' : 'text-slate-400 group-hover:text-indigo-400'
            }`} size={20} />
          </div>
        </div>
      </section>

      {/* 2. Blog Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4">

        {currentPosts.length === 0 ? (
          <div className="text-center py-20">
            <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full mb-4 ${
              darkMode ? 'bg-slate-800' : 'bg-white'
            }`}>
              <Search className={`w-5 h-5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>No results found</span>
            </div>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              "{searchTerm}" နှင့် ပတ်သက်သော ဆောင်းပါးများ မရှိသေးပါ။
            </p>
          </div>
        ) : (
          <>
            {/* Category Tags */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['All', 'Technology', 'Development', 'Design', 'AI', 'Startup'].map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                    searchTerm === cat.toLowerCase()
                      ? darkMode
                        ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white shadow-lg shadow-pink-500/30'
                        : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-300'
                      : darkMode
                        ? 'bg-slate-800 text-slate-300 hover:bg-pink-600/20 hover:text-pink-400'
                        : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                  }`}
                  onClick={() => setSearchTerm(cat === 'All' ? '' : cat.toLowerCase())}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {currentPosts.map((post, index) => (
                <BlogCard 
                  key={post.id} 
                  post={post} 
                  darkMode={darkMode}
                  HOST={HOST}
                  index={index}
                />
              ))}
            </div>
          </>
        )}

        {/* 3. Pagination Controls with Animation */}
        {totalPages > 1 && (
          <div className="mt-20 flex justify-center items-center gap-2 flex-wrap">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                currentPage === 1
                  ? darkMode
                    ? 'border-slate-700 text-slate-600 cursor-not-allowed'
                    : 'border-slate-100 text-slate-300 cursor-not-allowed'
                  : darkMode
                    ? 'border-slate-600 text-slate-400 hover:bg-gradient-to-r hover:from-pink-600 hover:to-indigo-600 hover:text-white hover:border-transparent'
                    : 'border-slate-300 text-slate-600 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700 hover:text-white hover:border-transparent'
              }`}
            >
              <ChevronLeft size={18} />
            </button>

            {[...Array(Math.min(totalPages, 5))].map((_, idx) => {
              let pageNumber;
              if (totalPages <= 5) {
                pageNumber = idx + 1;
              } else if (currentPage <= 3) {
                pageNumber = idx + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNumber = totalPages - 4 + idx;
              } else {
                pageNumber = currentPage - 2 + idx;
              }
              
              if (pageNumber > totalPages) return null;
              
              return (
                <button
                  key={pageNumber}
                  onClick={() => handlePageChange(pageNumber)}
                  className={`w-10 h-10 rounded-full font-bold flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                    currentPage === pageNumber
                      ? darkMode
                        ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white shadow-lg shadow-pink-500/30'
                        : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-300'
                      : darkMode
                        ? 'border border-slate-600 text-slate-400 hover:bg-slate-700 hover:text-pink-400'
                        : 'border border-slate-300 text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                currentPage === totalPages
                  ? darkMode
                    ? 'border-slate-700 text-slate-600 cursor-not-allowed'
                    : 'border-slate-100 text-slate-300 cursor-not-allowed'
                  : darkMode
                    ? 'border-slate-600 text-slate-400 hover:bg-gradient-to-r hover:from-pink-600 hover:to-indigo-600 hover:text-white hover:border-transparent'
                    : 'border-slate-300 text-slate-600 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700 hover:text-white hover:border-transparent'
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>

      {/* 4. Featured Posts Section */}
      {posts.length > 3 && (
        <section className={`py-16 transition-all duration-500 ${
          darkMode ? 'bg-slate-800/50' : 'bg-gradient-to-r from-indigo-50 to-pink-50'
        }`}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4">
                <Sparkles className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
                <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                  Editor's Pick
                </span>
              </div>
              <h2 className={`text-2xl md:text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Featured Articles
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.slice(0, 3).map((post, index) => (
                <FeaturedCard key={post.id} post={post} darkMode={darkMode} HOST={HOST} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Newsletter Section with Animation */}
      <section className={`py-20 border-t transition-all duration-500 ${
        darkMode 
          ? 'bg-slate-800 border-slate-700' 
          : 'bg-white border-slate-100'
      }`}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className={`p-10 md:p-16 rounded-[3rem] border shadow-sm transition-all duration-500 hover:scale-105 ${
            darkMode 
              ? 'bg-gradient-to-br from-slate-700 to-slate-800 border-slate-600' 
              : 'bg-gradient-to-br from-indigo-50 to-white border-indigo-100/50'
          }`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6">
              <TrendingUp className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
              <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                Never Miss a Post
              </span>
            </div>
            <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Stay Updated!
            </h2>
            <p className={`mb-8 max-w-md mx-auto ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              ဆောင်းပါးအသစ်တင်တိုင်း အသိပေးချက်ရယူဖို့ Subscribe လုပ်ထားလိုက်ပါ။
            </p>
            <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className={`flex-1 px-6 py-4 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                  darkMode 
                    ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-pink-500'
                    : 'bg-white border-slate-200 text-slate-900 focus:ring-indigo-500'
                }`}
              />
              <button 
                type="submit" 
                className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-lg ${
                  darkMode 
                    ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white hover:shadow-pink-500/30' 
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:shadow-indigo-300'
                }`}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Blog Card Component with Enhanced Hover Effects ---
const BlogCard = ({ post, darkMode, HOST, index }) => {
  const delay = index * 100;
  
  return (
    <article 
      className={`rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border group flex flex-col animate-fadeInUp cursor-pointer ${
        darkMode 
          ? 'bg-slate-800 border-slate-700 hover:border-pink-500/50 hover:scale-105' 
          : 'bg-white border-slate-200 hover:border-indigo-300 hover:scale-105'
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Image Container */}
      <div className="h-56 overflow-hidden relative bg-gradient-to-br from-indigo-600 to-pink-600">
        {post.thumbnail && (
          <img
            src={`${HOST}${post.thumbnail}`}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
        <div className="absolute top-4 left-4">
          <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg transition-all duration-300 group-hover:scale-105 ${
            darkMode 
              ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white' 
              : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white'
          }`}>
            {post.category_name || "Uncategorized"}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition duration-500">
          <Tag className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-grow">
        <div className={`flex items-center gap-4 text-xs mb-4 ${
          darkMode ? 'text-slate-500' : 'text-slate-400'
        }`}>
          <div className="flex items-center gap-1">
            <Calendar size={14} />
            {new Date(post.created_at).toLocaleDateString('en-GB', { 
              day: 'numeric', 
              month: 'short', 
              year: 'numeric' 
            })}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            {post.read_time || "5 min read"}
          </div>
        </div>

        <h3 className={`text-xl font-bold mb-3 transition-all duration-300 line-clamp-2 ${
          darkMode 
            ? 'text-white group-hover:text-pink-400' 
            : 'text-slate-900 group-hover:text-indigo-600'
        }`}>
          {post.title}
        </h3>

        <p className={`text-sm leading-relaxed mb-6 line-clamp-3 flex-grow ${
          darkMode ? 'text-slate-400' : 'text-slate-500'
        }`}>
          {post.excerpt}
        </p>

        <Link 
          to={`/blog/${post.slug || post.id}`} 
          className={`mt-auto inline-flex items-center gap-1 font-semibold text-sm transition-all duration-300 group-hover:gap-2 ${
            darkMode 
              ? 'text-indigo-400 hover:text-pink-400' 
              : 'text-indigo-600 hover:text-indigo-800'
          }`}
        >
          Read More 
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
};

// --- Featured Card Component ---
const FeaturedCard = ({ post, darkMode, HOST, index }) => {
  const delay = index * 150;
  
  return (
    <Link 
      to={`/blog/${post.slug || post.id}`}
      className={`group p-6 rounded-xl transition-all duration-500 hover:scale-105 flex items-center gap-4 animate-fadeInUp ${
        darkMode 
          ? 'bg-slate-700 hover:bg-gradient-to-r hover:from-pink-600 hover:to-indigo-600' 
          : 'bg-white hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700'
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
        {post.thumbnail && (
          <img 
            src={`${HOST}${post.thumbnail}`} 
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
          />
        )}
      </div>
      <div>
        <h4 className={`font-bold text-sm line-clamp-2 transition-colors duration-300 ${
          darkMode ? 'text-white group-hover:text-white' : 'text-slate-900 group-hover:text-white'
        }`}>
          {post.title}
        </h4>
        <p className={`text-xs mt-1 transition-colors duration-300 ${
          darkMode ? 'text-slate-400 group-hover:text-indigo-200' : 'text-slate-500 group-hover:text-indigo-200'
        }`}>
          {post.read_time || "5 min read"} read
        </p>
      </div>
    </Link>
  );
};

export default Blog;