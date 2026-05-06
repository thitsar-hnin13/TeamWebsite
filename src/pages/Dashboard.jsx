// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Layout, FileText, MessageSquare, Settings, Users, TrendingUp,
  Calendar, Clock, Star, Award, Briefcase, DollarSign,
  ChevronRight, Sparkles, Download, RefreshCw, Bell,
  Eye, Heart, Share2, MoreVertical, Filter
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const { darkMode } = useTheme();
  
  // Stats data
  const stats = [
    { label: 'Total Projects', value: '24', change: '+12%', icon: Layout, color: 'from-blue-500 to-cyan-500', period: 'vs last month' },
    { label: 'Blog Posts', value: '18', change: '+8%', icon: FileText, color: 'from-green-500 to-emerald-500', period: 'vs last month' },
    { label: 'Messages', value: '42', change: '+23%', icon: MessageSquare, color: 'from-yellow-500 to-orange-500', period: 'vs last month' },
    { label: 'Total Views', value: '15.2k', change: '+18%', icon: TrendingUp, color: 'from-purple-500 to-pink-500', period: 'vs last month' },
  ];

  // Recent projects
  const recentProjects = [
    { name: 'E-Commerce Platform', status: 'In Progress', progress: 75, deadline: 'Dec 15, 2024', priority: 'High' },
    { name: 'Mobile App Development', status: 'Review', progress: 90, deadline: 'Dec 10, 2024', priority: 'Medium' },
    { name: 'Portfolio Website', status: 'Completed', progress: 100, deadline: 'Dec 5, 2024', priority: 'Low' },
    { name: 'Admin Dashboard', status: 'Planning', progress: 30, deadline: 'Jan 15, 2025', priority: 'High' },
  ];

  // Recent activities
  const recentActivities = [
    { user: 'John Doe', action: 'commented on your project', time: '5 minutes ago', type: 'comment' },
    { user: 'Sarah Chen', action: 'assigned you to a new task', time: '1 hour ago', type: 'assignment' },
    { user: 'Mike Johnson', action: 'liked your blog post', time: '3 hours ago', type: 'like' },
    { user: 'Emily Davis', action: 'shared your portfolio', time: '5 hours ago', type: 'share' },
    { user: 'David Kim', action: 'sent you a message', time: '1 day ago', type: 'message' },
  ];

  // Top performing posts
  const topPosts = [
    { title: 'React 19 New Features', views: '2.5k', likes: 156, shares: 42, date: 'Dec 1, 2024' },
    { title: 'Tailwind CSS Best Practices', views: '1.8k', likes: 98, shares: 28, date: 'Nov 25, 2024' },
    { title: 'Django vs Flask Comparison', views: '1.2k', likes: 67, shares: 19, date: 'Nov 20, 2024' },
  ];

  return (
    <div className={`min-h-screen py-20 px-4 transition-all duration-500 relative overflow-hidden ${
      darkMode ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 to-indigo-50/30'
    }`}>
      
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-20 left-10 w-72 h-72 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow ${
          darkMode ? 'bg-indigo-600/20' : 'bg-indigo-200/50'
        }`}></div>
        <div className={`absolute bottom-20 right-10 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl animate-pulse-slow animation-delay-2000 ${
          darkMode ? 'bg-pink-600/20' : 'bg-pink-200/50'
        }`}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
              <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                Dashboard
              </span>
            </div>
            <h1 className={`text-3xl md:text-4xl font-black ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Welcome back, <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">John!</span>
            </h1>
            <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Here's what's happening with your projects today.
            </p>
          </div>
          <div className="flex gap-3">
            <button className={`p-3 rounded-xl transition-all duration-300 hover:scale-105 ${
              darkMode 
                ? 'bg-slate-800 text-slate-400 hover:text-pink-400' 
                : 'bg-white text-slate-600 hover:text-indigo-600 shadow-sm'
            }`}>
              <Bell size={20} />
            </button>
            <button className={`p-3 rounded-xl transition-all duration-300 hover:scale-105 ${
              darkMode 
                ? 'bg-slate-800 text-slate-400 hover:text-pink-400' 
                : 'bg-white text-slate-600 hover:text-indigo-600 shadow-sm'
            }`}>
              <RefreshCw size={20} />
            </button>
            <Link 
              to="/Settings" 
              className={`px-5 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                darkMode 
                  ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white' 
                  : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white'
              }`}
            >
              <Settings size={18} />
              Settings
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <DashboardStatCard key={index} stat={stat} darkMode={darkMode} index={index} />
          ))}
        </div>

        {/* Charts and Overview */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <div className={`rounded-2xl shadow-xl border overflow-hidden transition-all duration-500 ${
              darkMode 
                ? 'bg-slate-800 border-slate-700' 
                : 'bg-white border-slate-100'
            }`}>
              <div className={`px-6 py-4 border-b flex justify-between items-center ${
                darkMode ? 'border-slate-700' : 'border-slate-100'
              }`}>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Recent Projects
                </h2>
                <Link to="/portfolio" className={`text-sm font-medium flex items-center gap-1 transition-colors ${
                  darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
                }`}>
                  View All
                  <ChevronRight size={16} />
                </Link>
              </div>
              <div className="divide-y dark:divide-slate-700">
                {recentProjects.map((project, idx) => (
                  <ProjectRow key={idx} project={project} darkMode={darkMode} />
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <div className={`rounded-2xl shadow-xl border overflow-hidden transition-all duration-500 ${
              darkMode 
                ? 'bg-slate-800 border-slate-700' 
                : 'bg-white border-slate-100'
            }`}>
              <div className={`px-6 py-4 border-b flex justify-between items-center ${
                darkMode ? 'border-slate-700' : 'border-slate-100'
              }`}>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Recent Activity
                </h2>
                <button className={`text-sm font-medium flex items-center gap-1 transition-colors ${
                  darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
                }`}>
                  Filter
                  <Filter size={14} />
                </button>
              </div>
              <div className="divide-y dark:divide-slate-700 max-h-[400px] overflow-y-auto">
                {recentActivities.map((activity, idx) => (
                  <ActivityItem key={idx} activity={activity} darkMode={darkMode} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top Performing Posts */}
        <div className={`rounded-2xl shadow-xl border overflow-hidden transition-all duration-500 mb-8 ${
          darkMode 
            ? 'bg-slate-800 border-slate-700' 
            : 'bg-white border-slate-100'
        }`}>
          <div className={`px-6 py-4 border-b flex justify-between items-center ${
            darkMode ? 'border-slate-700' : 'border-slate-100'
          }`}>
            <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Top Performing Posts
            </h2>
            <Link to="/blog" className={`text-sm font-medium flex items-center gap-1 transition-colors ${
              darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
            }`}>
              Manage Posts
              <ChevronRight size={16} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}>
                <tr>
                  <th className={`px-6 py-3 text-left text-xs font-bold uppercase tracking-wider ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>Title</th>
                  <th className={`px-6 py-3 text-left text-xs font-bold uppercase tracking-wider ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>Views</th>
                  <th className={`px-6 py-3 text-left text-xs font-bold uppercase tracking-wider ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>Likes</th>
                  <th className={`px-6 py-3 text-left text-xs font-bold uppercase tracking-wider ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>Shares</th>
                  <th className={`px-6 py-3 text-left text-xs font-bold uppercase tracking-wider ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>Date</th>
                  <th className={`px-6 py-3 text-right text-xs font-bold uppercase tracking-wider ${
                    darkMode ? 'text-slate-400' : 'text-slate-500'
                  }`}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-700">
                {topPosts.map((post, idx) => (
                  <PostRow key={idx} post={post} darkMode={darkMode} />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <QuickActionButton 
            icon={<Briefcase />} 
            label="New Project" 
            color="from-blue-500 to-cyan-500"
            link="/portfolio"
            darkMode={darkMode}
          />
          <QuickActionButton 
            icon={<FileText />} 
            label="Write Blog" 
            color="from-green-500 to-emerald-500"
            link="/blog/create"
            darkMode={darkMode}
          />
          <QuickActionButton 
            icon={<Users />} 
            label="Find Talent" 
            color="from-purple-500 to-pink-500"
            link="/team"
            darkMode={darkMode}
          />
          <QuickActionButton 
            icon={<Download />} 
            label="Export Report" 
            color="from-orange-500 to-red-500"
            link="#"
            darkMode={darkMode}
          />
        </div>
      </div>
    </div>
  );
};

// --- Dashboard Stat Card ---
const DashboardStatCard = ({ stat, darkMode, index }) => {
  const delay = index * 100;
  
  return (
    <div className={`p-6 rounded-2xl border transition-all duration-500 hover:scale-105 animate-fadeInUp ${
      darkMode 
        ? 'bg-slate-800 border-slate-700 hover:shadow-xl hover:shadow-indigo-900/20' 
        : 'bg-white border-slate-100 shadow-sm hover:shadow-lg'
    }`} style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-r ${stat.color}`}>
          <stat.icon className="text-white" size={22} />
        </div>
        <span className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {stat.value}
        </span>
      </div>
      <p className={`font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
        {stat.label}
      </p>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs text-green-500 flex items-center gap-1">
          <TrendingUp size={12} />
          {stat.change}
        </span>
        <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
          {stat.period}
        </span>
      </div>
    </div>
  );
};

// --- Project Row Component ---
const ProjectRow = ({ project, darkMode }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'In Progress': return 'bg-yellow-500';
      case 'Review': return 'bg-blue-500';
      case 'Completed': return 'bg-green-500';
      case 'Planning': return 'bg-purple-500';
      default: return 'bg-slate-500';
    }
  };
  
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'text-red-500';
      case 'Medium': return 'text-yellow-500';
      case 'Low': return 'text-green-500';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex-1">
          <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {project.name}
          </h3>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${getStatusColor(project.status)}`} />
              <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {project.status}
              </span>
            </div>
            <span className={`text-xs font-medium ${getPriorityColor(project.priority)}`}>
              {project.priority} Priority
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Progress
            </p>
            <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {project.progress}%
            </p>
          </div>
          <div className="w-24 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>
          <button className={`p-2 rounded-lg transition-all hover:scale-110 ${
            darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'
          }`}>
            <MoreVertical size={16} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Activity Item Component ---
const ActivityItem = ({ activity, darkMode }) => {
  const getActivityIcon = (type) => {
    switch(type) {
      case 'comment': return <MessageSquare size={14} />;
      case 'assignment': return <Briefcase size={14} />;
      case 'like': return <Heart size={14} />;
      case 'share': return <Share2 size={14} />;
      case 'message': return <MessageSquare size={14} />;
      default: return <Bell size={14} />;
    }
  };

  return (
    <div className="px-6 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
      <div className="flex items-start gap-3">
        <div className={`p-1.5 rounded-full ${
          darkMode ? 'bg-slate-700' : 'bg-slate-100'
        }`}>
          {getActivityIcon(activity.type)}
        </div>
        <div className="flex-1">
          <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {activity.user}
            </span>
            {' '}{activity.action}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <Clock size={10} className={darkMode ? 'text-slate-500' : 'text-slate-400'} />
            <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              {activity.time}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Post Row Component ---
const PostRow = ({ post, darkMode }) => (
  <tr className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
    <td className={`px-6 py-4 font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
      {post.title}
    </td>
    <td className={`px-6 py-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
      <div className="flex items-center gap-1">
        <Eye size={14} />
        {post.views}
      </div>
    </td>
    <td className={`px-6 py-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
      <div className="flex items-center gap-1">
        <Heart size={14} className="text-red-500" />
        {post.likes}
      </div>
    </td>
    <td className={`px-6 py-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
      <div className="flex items-center gap-1">
        <Share2 size={14} className="text-blue-500" />
        {post.shares}
      </div>
    </td>
    <td className={`px-6 py-4 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
      {post.date}
    </td>
    <td className="px-6 py-4 text-right">
      <button className={`text-sm font-medium transition-colors ${
        darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
      }`}>
        Edit
      </button>
    </td>
  </tr>
);

// --- Quick Action Button ---
const QuickActionButton = ({ icon, label, color, link, darkMode }) => (
  <Link
    to={link}
    className={`group flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
      darkMode 
        ? 'bg-slate-800 border-slate-700 hover:border-pink-500/50' 
        : 'bg-white border-slate-200 hover:border-indigo-300 shadow-sm'
    }`}
  >
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-r ${color} transition-all duration-300 group-hover:scale-110`}>
      {icon}
    </div>
    <span className={`text-sm font-medium ${darkMode ? 'text-slate-300 group-hover:text-pink-400' : 'text-slate-600'}`}>
      {label}
    </span>
  </Link>
);

export default Dashboard;