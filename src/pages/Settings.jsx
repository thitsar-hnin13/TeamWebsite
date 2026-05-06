// src/pages/Settings.jsx
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, Mail, Phone, MapPin, Save, 
  Bell, Lock, Globe, Moon, Sun, Monitor,
  Shield, Key, Eye, EyeOff, Palette, Volume2,
  CreditCard, Download, Trash2, HelpCircle,
  Camera, Upload, X, ImageIcon,
  Calendar, Briefcase, Linkedin, Github, Twitter,
  Languages, Clock, Zap, Sparkles, Star, Award,
  TrendingUp, Users, DollarSign, Instagram, Facebook
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Settings = () => {
  const { darkMode, setDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const fileInputRef = useRef(null);
  
  // Profile form state
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+95 9 123 456 789',
    location: 'Yangon, Myanmar',
    bio: 'Full-stack developer with 5+ years of experience. Passionate about creating innovative web solutions.',
    birthday: '1995-06-15',
    company: 'Lwal Kuu Tech',
    position: 'Senior Frontend Developer',
    website: 'https://johndoe.com',
    github: 'https://github.com/johndoe',
    linkedin: 'https://linkedin.com/in/johndoe',
    twitter: 'https://twitter.com/johndoe'
  });

  // Two-factor auth state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  
  // Social links state
  const [socialLinks, setSocialLinks] = useState({
    instagram: 'https://instagram.com/johndoe',
    facebook: 'https://facebook.com/johndoe'
  });

  // Password form state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Data export state
  const [exportFormat, setExportFormat] = useState('json');
  const [exportLoading, setExportLoading] = useState(false);

  const [saveMessage, setSaveMessage] = useState('');
  const [activeLanguage, setActiveLanguage] = useState('english');

  // Handle avatar upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg')) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setSaveMessage('Avatar selected. Click Save to update.');
      setTimeout(() => setSaveMessage(''), 3000);
    } else {
      setSaveMessage('Please select a valid image (JPEG/PNG)');
      setTimeout(() => setSaveMessage(''), 3000);
    }
  };

  const removeAvatar = () => {
    setAvatarPreview(null);
    setAvatarFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleProfileSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveMessage('Profile updated successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    }, 1000);
  };

  const handlePasswordSave = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setSaveMessage('Passwords do not match!');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setSaveMessage('Password must be at least 6 characters!');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveMessage('Password changed successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setSaveMessage(''), 3000);
    }, 1000);
  };

  const handleExportData = () => {
    setExportLoading(true);
    setTimeout(() => {
      const exportData = {
        profile: profileData,
        socialLinks: socialLinks,
        exportDate: new Date().toISOString(),
        format: exportFormat
      };
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
      const exportFileDefaultName = `lwalkuu_data_${new Date().toISOString().slice(0,19)}.${exportFormat === 'json' ? 'json' : 'csv'}`;
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      setExportLoading(false);
      setSaveMessage('Data exported successfully!');
      setTimeout(() => setSaveMessage(''), 3000);
    }, 1000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User size={18} /> },
    { id: 'security', label: 'Security', icon: <Shield size={18} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
    { id: 'social', label: 'Social', icon: <Users size={18} /> },
    { id: 'billing', label: 'Billing', icon: <CreditCard size={18} /> },
    { id: 'data', label: 'Data & Privacy', icon: <Download size={18} /> },
  ];

  return (
    <div className={`min-h-screen py-20 px-4 transition-all duration-500 ${
      darkMode ? 'bg-slate-900' : 'bg-gradient-to-br from-slate-50 to-indigo-50/30'
    }`}>
      
      <div className="max-w-6xl mx-auto">
        {/* Header with stats */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
                <span className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                  Account Settings
                </span>
              </div>
              <h1 className={`text-3xl md:text-4xl font-black ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Settings
              </h1>
              <p className={`mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Manage your account preferences and settings
              </p>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              darkMode ? 'bg-slate-800' : 'bg-white shadow-sm'
            }`}>
              <Star className={`w-4 h-4 ${darkMode ? 'text-pink-400' : 'text-yellow-500'}`} />
              <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Pro Member
              </span>
            </div>
          </div>
        </div>

        {/* Success Message with animation */}
        {saveMessage && (
          <div className={`mb-6 p-4 rounded-xl text-sm font-bold animate-fadeIn flex items-center gap-2 ${
            darkMode 
              ? 'bg-green-900/30 text-green-400 border border-green-500/30' 
              : 'bg-green-50 text-green-600 border border-green-200'
          }`}>
            <Sparkles size={16} />
            {saveMessage}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Tabs with hover effect */}
          <div className="lg:w-72 flex-shrink-0">
            <div className={`sticky top-24 rounded-2xl border overflow-hidden transition-all duration-300 ${
              darkMode ? 'bg-slate-800/50 border-slate-700 backdrop-blur-sm' : 'bg-white/50 border-slate-200 backdrop-blur-sm'
            }`}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-all duration-300 group ${
                    activeTab === tab.id
                      ? darkMode
                        ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-lg'
                        : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white shadow-lg'
                      : darkMode
                        ? 'text-slate-400 hover:bg-slate-700 hover:text-pink-400'
                        : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'
                  }`}
                >
                  <span className={`transition-all duration-300 group-hover:scale-110`}>
                    {tab.icon}
                  </span>
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="ml-auto w-1 h-6 rounded-full bg-white/50"></div>
                  )}
                </button>
              ))}
            </div>
            
            {/* Sidebar Tip */}
            <div className={`mt-6 p-4 rounded-xl text-center text-xs ${
              darkMode ? 'bg-slate-800/30 text-slate-500' : 'bg-slate-100 text-slate-500'
            }`}>
              <Shield size={16} className="mx-auto mb-2" />
              Your data is encrypted and secure
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className={`rounded-2xl border overflow-hidden transition-all duration-500 ${
              darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
            }`}>
              
              {/* ========== PROFILE TAB with Avatar Upload ========== */}
              {activeTab === 'profile' && (
                <div>
                  <div className={`px-6 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Profile Settings
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Update your personal information and profile picture
                    </p>
                  </div>
                  <div className="p-6 space-y-6">
                    
                    {/* Avatar Upload Section */}
                    <div className={`p-6 rounded-xl border-2 border-dashed text-center transition-all duration-300 ${
                      darkMode ? 'border-slate-700 hover:border-pink-500' : 'border-slate-200 hover:border-indigo-300'
                    }`}>
                      <div className="flex flex-col items-center gap-4">
                        <div className="relative">
                          <div className="w-28 h-28 rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 flex items-center justify-center overflow-hidden">
                            {avatarPreview ? (
                              <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                              <User size={48} className="text-white" />
                            )}
                          </div>
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className={`absolute bottom-0 right-0 p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
                              darkMode ? 'bg-slate-700 text-pink-400' : 'bg-white text-indigo-600'
                            }`}
                          >
                            <Camera size={16} />
                          </button>
                          {avatarPreview && (
                            <button
                              onClick={removeAvatar}
                              className="absolute top-0 right-0 p-1 rounded-full bg-red-500 text-white hover:scale-110 transition"
                            >
                              <X size={12} />
                            </button>
                          )}
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/jpg"
                            onChange={handleAvatarUpload}
                            className="hidden"
                          />
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            Profile Picture
                          </p>
                          <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            JPG, PNG or GIF. Max 2MB.
                          </p>
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className={`mt-3 px-4 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105 inline-flex items-center gap-1 ${
                              darkMode ? 'bg-slate-700 text-pink-400 hover:bg-slate-600' : 'bg-slate-100 text-indigo-600 hover:bg-slate-200'
                            }`}
                          >
                            <Upload size={12} />
                            Upload New
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={profileData.name}
                          onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          Location
                        </label>
                        <input
                          type="text"
                          value={profileData.location}
                          onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className={`block text-sm font-bold mb-2 flex items-center gap-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          <Calendar size={16} />
                          Birthday
                        </label>
                        <input
                          type="date"
                          value={profileData.birthday}
                          onChange={(e) => setProfileData({...profileData, birthday: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          Company
                        </label>
                        <input
                          type="text"
                          value={profileData.company}
                          onChange={(e) => setProfileData({...profileData, company: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                          placeholder="Your company"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          Position
                        </label>
                        <input
                          type="text"
                          value={profileData.position}
                          onChange={(e) => setProfileData({...profileData, position: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                          placeholder="Your position"
                        />
                      </div>
                      <div>
                        <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                          Website
                        </label>
                        <input
                          type="url"
                          value={profileData.website}
                          onChange={(e) => setProfileData({...profileData, website: e.target.value})}
                          className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                          placeholder="https://yourwebsite.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Bio
                      </label>
                      <textarea
                        rows="4"
                        value={profileData.bio}
                        onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                        className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition resize-none ${
                          darkMode 
                            ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                            : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                        }`}
                        placeholder="Tell us about yourself..."
                      />
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={handleProfileSave}
                        disabled={isSaving}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
                          isSaving
                            ? 'bg-indigo-400 cursor-not-allowed'
                            : darkMode
                              ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white hover:scale-105 hover:shadow-lg'
                              : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:scale-105 hover:shadow-lg'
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
                  </div>
                </div>
              )}

              {/* ========== SECURITY TAB with 2FA ========== */}
              {activeTab === 'security' && (
                <div>
                  <div className={`px-6 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Security Settings
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Change your password and security preferences
                    </p>
                  </div>
                  <div className="p-6 space-y-6">
                    {/* Password Change Form */}
                    <div className={`p-5 rounded-xl ${darkMode ? 'bg-slate-700/30' : 'bg-slate-50'}`}>
                      <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        <Key size={18} />
                        Change Password
                      </h3>
                      <div className="space-y-4">
                        <div>
                          <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                            Current Password
                          </label>
                          <div className="relative">
                            <input
                              type={showCurrentPassword ? 'text' : 'password'}
                              value={passwordData.currentPassword}
                              onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                              className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition pr-10 ${
                                darkMode 
                                  ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                              }`}
                              placeholder="Enter current password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                              {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                            New Password
                          </label>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              value={passwordData.newPassword}
                              onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                              className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition pr-10 ${
                                darkMode 
                                  ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                              }`}
                              placeholder="Enter new password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword(!showNewPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                              {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                          <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            Password must be at least 6 characters
                          </p>
                        </div>
                        <div>
                          <label className={`block text-sm font-bold mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                            Confirm New Password
                          </label>
                          <div className="relative">
                            <input
                              type={showConfirmPassword ? 'text' : 'password'}
                              value={passwordData.confirmPassword}
                              onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                              className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition pr-10 ${
                                darkMode 
                                  ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
                              }`}
                              placeholder="Confirm new password"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2"
                            >
                              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Two-Factor Authentication */}
                    <div className={`p-5 rounded-xl ${darkMode ? 'bg-slate-700/30' : 'bg-slate-50'}`}>
                      <div className="flex items-center justify-between flex-wrap gap-3">
                        <div>
                          <h3 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            <Shield size={18} />
                            Two-Factor Authentication
                          </h3>
                          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Add an extra layer of security to your account
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={twoFactorEnabled}
                            onChange={() => setTwoFactorEnabled(!twoFactorEnabled)}
                            className="sr-only peer"
                          />
                          <div className={`w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all ${
                            darkMode
                              ? 'bg-slate-600 peer-checked:bg-pink-600'
                              : 'bg-slate-300 peer-checked:bg-indigo-600'
                          }`}></div>
                        </label>
                      </div>
                      {twoFactorEnabled && (
                        <div className={`mt-4 p-3 rounded-lg text-sm ${darkMode ? 'bg-slate-800 text-slate-300' : 'bg-white text-slate-600'}`}>
                          <p>2FA is enabled. Your account is more secure now.</p>
                        </div>
                      )}
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={handlePasswordSave}
                        disabled={isSaving}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
                          isSaving
                            ? 'bg-indigo-400 cursor-not-allowed'
                            : darkMode
                              ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white hover:scale-105'
                              : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:scale-105'
                        }`}
                      >
                        {isSaving ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Key size={16} />
                        )}
                        {isSaving ? 'Updating...' : 'Update Password'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ========== NOTIFICATIONS TAB ========== */}
              {activeTab === 'notifications' && (
                <div>
                  <div className={`px-6 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Notification Preferences
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Choose what notifications you want to receive
                    </p>
                  </div>
                  <div className="p-6 space-y-4">
                    <NotificationItem 
                      title="Email Notifications" 
                      description="Receive email updates about your account activity"
                      defaultChecked={true}
                      darkMode={darkMode}
                    />
                    <NotificationItem 
                      title="Push Notifications" 
                      description="Receive push notifications on your desktop and mobile"
                      defaultChecked={true}
                      darkMode={darkMode}
                    />
                    <NotificationItem 
                      title="Project Updates" 
                      description="Get notified when projects are updated or commented"
                      defaultChecked={true}
                      darkMode={darkMode}
                    />
                    <NotificationItem 
                      title="Marketing Emails" 
                      description="Receive promotional emails, newsletters and offers"
                      defaultChecked={false}
                      darkMode={darkMode}
                    />
                    <NotificationItem 
                      title="Security Alerts" 
                      description="Important security notifications about your account"
                      defaultChecked={true}
                      darkMode={darkMode}
                    />
                  </div>
                </div>
              )}

              {/* ========== APPEARANCE TAB ========== */}
              {activeTab === 'appearance' && (
                <div>
                  <div className={`px-6 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Appearance Settings
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Customize how the app looks and feels
                    </p>
                  </div>
                  <div className="p-6 space-y-6">
                    <div>
                      <label className={`block text-sm font-bold mb-3 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Theme
                      </label>
                      <div className="grid grid-cols-3 gap-4">
                        <button
                          onClick={() => setDarkMode(false)}
                          className={`p-4 rounded-xl border text-center transition-all duration-300 hover:scale-105 ${
                            !darkMode
                              ? darkMode
                                ? 'border-pink-500 bg-slate-700'
                                : 'border-indigo-600 bg-indigo-50'
                              : darkMode
                                ? 'border-slate-700 hover:border-pink-500'
                                : 'border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          <Sun size={24} className={`mx-auto mb-2 ${!darkMode ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Light</span>
                        </button>
                        <button
                          onClick={() => setDarkMode(true)}
                          className={`p-4 rounded-xl border text-center transition-all duration-300 hover:scale-105 ${
                            darkMode
                              ? 'border-pink-500 bg-slate-700'
                              : 'border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          <Moon size={24} className={`mx-auto mb-2 ${darkMode ? 'text-pink-400' : 'text-slate-400'}`} />
                          <span className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Dark</span>
                        </button>
                        <button
                          className={`p-4 rounded-xl border text-center transition-all duration-300 hover:scale-105 ${
                            darkMode
                              ? 'border-slate-700 hover:border-pink-500'
                              : 'border-slate-200 hover:border-indigo-300'
                          }`}
                        >
                          <Monitor size={24} className={`mx-auto mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-400'}`} />
                          <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>System</span>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className={`block text-sm font-bold mb-3 flex items-center gap-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        <Languages size={16} />
                        Language
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {['english', 'myanmar', 'japanese', 'korean'].map((lang) => (
                          <button
                            key={lang}
                            onClick={() => setActiveLanguage(lang)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 capitalize ${
                              activeLanguage === lang
                                ? darkMode
                                  ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white'
                                  : 'bg-indigo-600 text-white'
                                : darkMode
                                  ? 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                          >
                            {lang}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className={`block text-sm font-bold mb-3 flex items-center gap-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        <Volume2 size={16} />
                        Sound Effects
                      </label>
                      <NotificationItem 
                        title="Enable Sound Effects" 
                        description="Play sounds for notifications and actions"
                        defaultChecked={true}
                        darkMode={darkMode}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ========== SOCIAL TAB ========== */}
              {activeTab === 'social' && (
                <div>
                  <div className={`px-6 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Social Media Links
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Connect your social media accounts
                    </p>
                  </div>
                  <div className="p-6 space-y-5">
                    <SocialLinkInput 
                      icon={<Github size={18} />}
                      label="GitHub"
                      value={profileData.github}
                      onChange={(val) => setProfileData({...profileData, github: val})}
                      placeholder="https://github.com/username"
                      darkMode={darkMode}
                    />
                    <SocialLinkInput 
                      icon={<Linkedin size={18} />}
                      label="LinkedIn"
                      value={profileData.linkedin}
                      onChange={(val) => setProfileData({...profileData, linkedin: val})}
                      placeholder="https://linkedin.com/in/username"
                      darkMode={darkMode}
                    />
                    <SocialLinkInput 
                      icon={<Twitter size={18} />}
                      label="Twitter"
                      value={profileData.twitter}
                      onChange={(val) => setProfileData({...profileData, twitter: val})}
                      placeholder="https://twitter.com/username"
                      darkMode={darkMode}
                    />
                    <SocialLinkInput 
                      icon={<Instagram size={18} />}
                      label="Instagram"
                      value={socialLinks.instagram}
                      onChange={(val) => setSocialLinks({...socialLinks, instagram: val})}
                      placeholder="https://instagram.com/username"
                      darkMode={darkMode}
                    />
                    <SocialLinkInput 
                      icon={<Facebook size={18} />}
                      label="Facebook"
                      value={socialLinks.facebook}
                      onChange={(val) => setSocialLinks({...socialLinks, facebook: val})}
                      placeholder="https://facebook.com/username"
                      darkMode={darkMode}
                    />
                    <div className="pt-4">
                      <button
                        onClick={handleProfileSave}
                        disabled={isSaving}
                        className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${
                          isSaving
                            ? 'bg-indigo-400 cursor-not-allowed'
                            : darkMode
                              ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white hover:scale-105'
                              : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:scale-105'
                        }`}
                      >
                        {isSaving ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Save size={16} />
                        )}
                        {isSaving ? 'Saving...' : 'Save Social Links'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ========== BILLING TAB ========== */}
              {activeTab === 'billing' && (
                <div>
                  <div className={`px-6 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Billing & Subscription
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Manage your subscription and payment methods
                    </p>
                  </div>
                  <div className="p-6 space-y-6">
                    {/* Current Plan */}
                    <div className={`p-5 rounded-xl ${darkMode ? 'bg-gradient-to-r from-indigo-900/30 to-pink-900/30' : 'bg-gradient-to-r from-indigo-50 to-pink-50'}`}>
                      <div className="flex justify-between items-center flex-wrap gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Award className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`} />
                            <span className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-pink-400' : 'text-indigo-600'}`}>
                              Current Plan
                            </span>
                          </div>
                          <p className={`text-2xl font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            Professional
                          </p>
                          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Billed annually • $98/year
                          </p>
                        </div>
                        <button className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105 ${
                          darkMode 
                            ? 'bg-gradient-to-r from-pink-600 to-indigo-600 text-white'
                            : 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white'
                        }`}>
                          Upgrade Plan
                        </button>
                      </div>
                    </div>
                    
                    {/* Payment Methods */}
                    <div>
                      <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        <CreditCard size={18} />
                        Payment Methods
                      </h3>
                      <div className={`flex items-center justify-between p-4 rounded-xl border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                        <div className="flex items-center gap-3">
                          <CreditCard size={24} className="text-indigo-500" />
                          <div>
                            <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                              Visa ending in 4242
                            </p>
                            <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                              Expires 12/2025
                            </p>
                          </div>
                        </div>
                        <button className={`text-sm ${darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'}`}>
                          Edit
                        </button>
                      </div>
                      <button className={`mt-3 text-sm font-medium transition-all hover:scale-105 inline-flex items-center gap-1 ${
                        darkMode ? 'text-pink-400 hover:text-pink-300' : 'text-indigo-600 hover:text-indigo-800'
                      }`}>
                        + Add Payment Method
                      </button>
                    </div>

                    {/* Billing History */}
                    <div>
                      <h3 className={`text-lg font-bold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        <Clock size={18} />
                        Billing History
                      </h3>
                      <div className="space-y-2">
                        {[
                          { date: 'Dec 1, 2024', amount: '$98.00', status: 'Paid', invoice: '#INV-001' },
                          { date: 'Nov 1, 2024', amount: '$98.00', status: 'Paid', invoice: '#INV-002' },
                          { date: 'Oct 1, 2024', amount: '$98.00', status: 'Paid', invoice: '#INV-003' },
                        ].map((bill, idx) => (
                          <div key={idx} className={`flex items-center justify-between p-3 rounded-lg ${darkMode ? 'bg-slate-700/30' : 'bg-slate-50'}`}>
                            <div>
                              <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>{bill.date}</p>
                              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{bill.invoice}</p>
                            </div>
                            <div className="text-right">
                              <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{bill.amount}</p>
                              <span className={`text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-500`}>
                                {bill.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ========== DATA & PRIVACY TAB ========== */}
              {activeTab === 'data' && (
                <div>
                  <div className={`px-6 py-5 border-b ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Data & Privacy
                    </h2>
                    <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Manage your data and privacy settings
                    </p>
                  </div>
                  <div className="p-6 space-y-6">
                    {/* Export Data */}
                    <div className={`p-5 rounded-xl ${darkMode ? 'bg-slate-700/30' : 'bg-slate-50'}`}>
                      <h3 className={`text-lg font-bold mb-3 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        <Download size={18} />
                        Export Your Data
                      </h3>
                      <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Download all your data in a readable format
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <select
                          value={exportFormat}
                          onChange={(e) => setExportFormat(e.target.value)}
                          className={`px-4 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 ${
                            darkMode 
                              ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
                              : 'bg-white border-slate-200 text-slate-900 focus:ring-indigo-500'
                          }`}
                        >
                          <option value="json">JSON Format</option>
                          <option value="csv">CSV Format</option>
                        </select>
                        <button
                          onClick={handleExportData}
                          disabled={exportLoading}
                          className={`px-5 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105 flex items-center gap-2 ${
                            darkMode 
                              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                              : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          {exportLoading ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Download size={14} />
                          )}
                          Export Data
                        </button>
                      </div>
                    </div>

                    {/* Delete Account */}
                    <div className={`p-5 rounded-xl border-2 border-red-500/30 ${darkMode ? 'bg-red-900/10' : 'bg-red-50'}`}>
                      <h3 className={`text-lg font-bold mb-3 flex items-center gap-2 text-red-500`}>
                        <Trash2 size={18} />
                        Delete Account
                      </h3>
                      <p className={`text-sm mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Permanently delete your account and all associated data. This action cannot be undone.
                      </p>
                      <button className="px-5 py-2 rounded-xl text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-all hover:scale-105">
                        Delete My Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Notification Item Component
const NotificationItem = ({ title, description, defaultChecked, darkMode }) => {
  const [checked, setChecked] = useState(defaultChecked);
  
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>{title}</p>
        <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={() => setChecked(!checked)}
          className="sr-only peer"
        />
        <div className={`w-11 h-6 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all ${
          darkMode
            ? 'bg-slate-600 peer-checked:bg-pink-600'
            : 'bg-slate-300 peer-checked:bg-indigo-600'
        }`}></div>
      </label>
    </div>
  );
};

// Social Link Input Component
const SocialLinkInput = ({ icon, label, value, onChange, placeholder, darkMode }) => (
  <div>
    <label className={`block text-sm font-bold mb-2 flex items-center gap-2 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
      {icon}
      {label}
    </label>
    <input
      type="url"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-full px-4 py-2.5 rounded-xl border focus:outline-none focus:ring-2 transition ${
        darkMode 
          ? 'bg-slate-700 border-slate-600 text-white focus:ring-pink-500'
          : 'bg-slate-50 border-slate-200 text-slate-900 focus:ring-indigo-500'
      }`}
      placeholder={placeholder}
    />
  </div>
);

export default Settings;