// src/pages/Profile.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, Mail, Phone, MapPin, Edit2, Save, X, 
  Calendar, Award, Briefcase, Heart, Star, TrendingUp,
  Camera, Shield, Bell, Lock, Globe, Coffee
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Profile = () => {
  const { darkMode } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+95 9 123 456 789',
    location: 'Yangon, Myanmar',
    bio: 'Full-stack developer with 5+ years of experience. Passionate about creating innovative web solutions.',
    position: 'Senior Frontend Developer',
    company: 'Lwal Kuu Tech'
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsEditing(false);
      setIsSaving(false);
      setSaveMessage('Profile updated successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    }, 1000);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to original if needed
  };

  // User stats
  const userStats = [
    { label: 'Projects Completed', value: '24', icon: <Briefcase />, color: 'from-blue-500 to-cyan-500' },
    { label: 'Happy Clients', value: '18', icon: <Heart />, color: 'from-red-500 to-pink-500' },
    { label: 'Years Experience', value: '5+', icon: <Award />, color: 'from-yellow-500 to-orange-500' },
    { label: 'Contributions', value: '156', icon: <TrendingUp />, color: 'from-green-500 to-emerald-500' },
  ];

  // Recent activities
  const recentActivities = [
    { action: 'Completed project "E-Commerce Platform"', time: '2 days ago', type: 'project' },
    { action: 'Posted new blog article "React 19 Features"', time: '5 days ago', type: 'blog' },
    { action: 'Responded to client feedback', time: '1 week ago', type: 'feedback' },
    { action: 'Updated portfolio with new design', time: '2 weeks ago', type: 'update' },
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

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className={`text-3xl md:text-4xl font-black ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              My Profile
            </h1>
            <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Manage your personal information
            </p>
          </div>
          <Link 
            to="/dashboard" 
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 ${
              darkMode 
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' 
                : 'bg-white text-slate-600 hover:bg-slate-100 shadow-sm'
            }`}
          >
            Back to Dashboard
          </Link>
        </div>

        {/* Success Message */}
        {saveMessage && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-bold animate-fadeIn flex items-center gap-2 ${
            darkMode 
              ? 'bg-green-900/30 text-green-400 border border-green-500/30' 
              : 'bg-green-50 text-green-600 border border-green-200'
          }`}>
            <Save size={16} />
            {saveMessage}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN - Profile Card */}
          <div className="lg:col-span-1">
            <div className={`sticky top-24 rounded-2xl shadow-xl border overflow-hidden transition-all duration-500 animate-fadeInLeft ${
              darkMode 
                ? 'bg-slate-800 border-slate-700' 
                : 'bg-white border-slate-100'
            }`}>
              {/* Profile Header with Cover */}
              <div className={`relative h-32 bg-gradient-to-r ${
                darkMode ? 'from-indigo-600 to-pink-600' : 'from-indigo-600 to-indigo-700'
              }`}>
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                  <div className="relative group cursor-pointer">
                    <div className="w-24 h-24 rounded-full border-4 border-white bg-white dark:bg-slate-800 flex items-center justify-center shadow-xl transition-all duration-300 group-hover:scale-105">
                      <User size={48} className="text-indigo-600" />
                    </div>
                    <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <Camera size={20} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-16 pb-6 text-center px-6">
                <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {formData.name}
                </h2>
                <p className={`text-sm mt-1 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  {formData.position}
                </p>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {formData.company}
                </p>
                
                <div className="flex justify-center gap-2 mt-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <Calendar size={12} className="inline mr-1" />
                    Joined 2024
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    <Star size={12} className="inline mr-1" />
                    Pro Member
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t dark:border-slate-700">
                  <div>
                    <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>24</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Projects</p>
                  </div>
                  <div>
                    <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>18</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Reviews</p>
                  </div>
                </div>
              </div>

              {/* Contact Info Summary */}
              <div className={`px-6 py-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-indigo-600" />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{formData.email}</span>
                </div>
                <div className="flex items-center gap-3 mt-3 text-sm">
                  <Phone size={16} className="text-indigo-600" />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{formData.phone}</span>
                </div>
                <div className="flex items-center gap-3 mt-3 text-sm">
                  <MapPin size={16} className="text-indigo-600" />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{formData.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Edit Form & Activity */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Edit Profile Section */}
            <div className={`rounded-2xl shadow-xl border overflow-hidden transition-all duration-500 animate-fadeInRight ${
              darkMode 
                ? 'bg-slate-800 border-slate-700' 
                : 'bg-white border-slate-100'
            }`}>
              <div className={`px-6 py-4 border-b flex justify-between items-center ${
                darkMode ? 'border-slate-700' : 'border-slate-100'
              }`}>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Personal Information
                </h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                      darkMode 
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    <Edit2 size={16} />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCancel}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                        darkMode 
                          ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <X size={16} />
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={isSaving}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                        isSaving
                          ? 'bg-indigo-400 cursor-not-allowed'
                          : darkMode
                            ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white'
                            : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white'
                      }`}
                    >
                      {isSaving ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Save size={16} />
                      )}
                      {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </div>

              <div className="p-6 space-y-5">
                {/* Name */}
                <div>
                  <label className={`block text-sm font-bold mb-2 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                        darkMode 
                          ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                      }`}
                    />
                  ) : (
                    <p className={`text-lg font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {formData.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className={`block text-sm font-bold mb-2 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Email Address
                  </label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                        darkMode 
                          ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                      }`}
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Mail size={18} className="text-indigo-600" />
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {formData.email}
                      </p>
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className={`block text-sm font-bold mb-2 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Phone Number
                  </label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                        darkMode 
                          ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                      }`}
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Phone size={18} className="text-indigo-600" />
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {formData.phone}
                      </p>
                    </div>
                  )}
                </div>

                {/* Location */}
                <div>
                  <label className={`block text-sm font-bold mb-2 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Location
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 ${
                        darkMode 
                          ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                      }`}
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <MapPin size={18} className="text-indigo-600" />
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {formData.location}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bio */}
                <div>
                  <label className={`block text-sm font-bold mb-2 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      rows="3"
                      value={formData.bio}
                      onChange={(e) => setFormData({...formData, bio: e.target.value})}
                      className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-all duration-300 resize-none ${
                        darkMode 
                          ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                      }`}
                    />
                  ) : (
                    <p className={`leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      {formData.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {userStats.map((stat, idx) => (
                <div key={idx} className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-slate-800 border-slate-700' 
                    : 'bg-white border-slate-100 shadow-sm'
                }`}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 bg-gradient-to-r ${stat.color}`}>
                    <div className="text-white">{stat.icon}</div>
                  </div>
                  <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {stat.value}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className={`rounded-2xl shadow-xl border overflow-hidden ${
              darkMode 
                ? 'bg-slate-800 border-slate-700' 
                : 'bg-white border-slate-100'
            }`}>
              <div className={`px-6 py-4 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Recent Activity
                </h2>
              </div>
              <div className="divide-y dark:divide-slate-700">
                {recentActivities.map((activity, idx) => (
                  <div key={idx} className="px-6 py-4 flex items-center justify-between group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'project' ? 'bg-green-500' :
                        activity.type === 'blog' ? 'bg-blue-500' :
                        activity.type === 'feedback' ? 'bg-yellow-500' : 'bg-purple-500'
                      }`} />
                      <div>
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          {activity.action}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                          {activity.time}
                        </p>
                      </div>
                    </div>
                    <button className={`text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                      darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
                    }`}>
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Account Settings Links */}
            <div className={`rounded-2xl shadow-xl border overflow-hidden ${
              darkMode 
                ? 'bg-slate-800 border-slate-700' 
                : 'bg-white border-slate-100'
            }`}>
              <div className={`px-6 py-4 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Account Settings
                </h2>
              </div>
              <div className="divide-y dark:divide-slate-700">
                <SettingLink icon={<Shield />} label="Security" description="Password, 2FA, Security questions" darkMode={darkMode} />
                <SettingLink icon={<Bell />} label="Notifications" description="Email, Push notifications" darkMode={darkMode} />
                <SettingLink icon={<Lock />} label="Privacy" description="Data sharing, Account visibility" darkMode={darkMode} />
                <SettingLink icon={<Globe />} label="Language" description="English, Myanmar" darkMode={darkMode} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Setting Link Component ---
const SettingLink = ({ icon, label, description, darkMode }) => (
  <div className="px-6 py-4 flex items-center justify-between group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
        {icon}
      </div>
      <div>
        <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>{label}</p>
        <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{description}</p>
      </div>
    </div>
    <button className={`text-xs font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 ${
      darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
    }`}>
      Configure →
    </button>
  </div>
);

export default Profile;