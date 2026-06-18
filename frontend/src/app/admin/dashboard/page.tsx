'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Layers,
  Briefcase,
  Users,
  Star,
  HelpCircle,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  User,
  Monitor,
  Heart,
  Compass,
} from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { Overview } from '../../../components/admin/Overview';
import { HeroManager } from '../../../components/admin/HeroManager';
import { AboutManager } from '../../../components/admin/AboutManager';
import { ServicesManager } from '../../../components/admin/ServicesManager';
import { ProjectsManager } from '../../../components/admin/ProjectsManager';
import { TeamManager } from '../../../components/admin/TeamManager';
import { ReviewsManager } from '../../../components/admin/ReviewsManager';
import { FAQManager } from '../../../components/admin/FAQManager';
import { ContactInfoManager } from '../../../components/admin/ContactInfoManager';
import { MessagesManager } from '../../../components/admin/MessagesManager';
import { SettingsManager } from '../../../components/admin/SettingsManager';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { admin, isAuthenticated, loading, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Authenticate guard
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/admin/login');
    }
  }, [isAuthenticated, loading, router]);

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-zinc-400">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-t-transparent border-[#10b981]" />
          <span className="text-sm font-semibold tracking-wider animate-pulse">Checking credentials...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Prevents flashing dashboard content while redirecting
  }

  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'hero', label: 'Hero Section', icon: <Monitor className="h-4 w-4" /> },
    { id: 'about', label: 'About Agency', icon: <Compass className="h-4 w-4" /> },
    { id: 'services', label: 'Services Catalog', icon: <Layers className="h-4 w-4" /> },
    { id: 'projects', label: 'Projects Grid', icon: <Briefcase className="h-4 w-4" /> },
    { id: 'team', label: 'Creative Team', icon: <Users className="h-4 w-4" /> },
    { id: 'reviews', label: 'Client Reviews', icon: <Star className="h-4 w-4" /> },
    { id: 'faqs', label: 'FAQ Accordions', icon: <HelpCircle className="h-4 w-4" /> },
    { id: 'contact-info', label: 'Contact Info', icon: <Heart className="h-4 w-4" /> },
    { id: 'messages', label: 'Customer Mail', icon: <Mail className="h-4 w-4" /> },
    { id: 'settings', label: 'Site Settings', icon: <Settings className="h-4 w-4" /> },
  ];

  // Render components dynamically based on chosen tab
  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview onSelectTab={setActiveTab} />;
      case 'hero':
        return <HeroManager />;
      case 'about':
        return <AboutManager />;
      case 'services':
        return <ServicesManager />;
      case 'projects':
        return <ProjectsManager />;
      case 'team':
        return <TeamManager />;
      case 'reviews':
        return <ReviewsManager />;
      case 'faqs':
        return <FAQManager />;
      case 'contact-info':
        return <ContactInfoManager />;
      case 'messages':
        return <MessagesManager />;
      case 'settings':
        return <SettingsManager />;
      default:
        return <Overview onSelectTab={setActiveTab} />;
    }
  };

  const activeLabel = menuItems.find((item) => item.id === activeTab)?.label || 'Overview';

  return (
    <div className="min-h-screen bg-[#030712] flex flex-col md:flex-row relative">
      {/* Mobile Header bar */}
      <div className="md:hidden w-full flex items-center justify-between px-6 py-4 border-b border-zinc-800/80 bg-[#030712]/80 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center gap-1">
          <span className="font-extrabold tracking-wider bg-gradient-to-r from-white to-[#10b981] bg-clip-text text-transparent text-sm">
            APEX CONTROL
          </span>
          <span className="h-1 w-1 bg-[#10b981] rounded-full"></span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-zinc-400 font-bold bg-zinc-900 border border-zinc-800 px-2.5 py-1 rounded-full uppercase">
            {activeLabel}
          </span>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar navigation */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-[#02050d] border-r border-zinc-800/80 flex flex-col justify-between z-40 transform md:transform-none transition-transform duration-300 md:static ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col gap-6">
          {/* Brand header */}
          <div className="px-6 py-6 border-b border-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-black tracking-wider bg-gradient-to-r from-white to-[#10b981] bg-clip-text text-transparent">
                APEX PANEL
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-zinc-500 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex flex-col gap-1 px-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#10b981]/10 text-[#10b981] border-l-2 border-[#10b981]'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* User profile / logout */}
        <div className="p-4 border-t border-zinc-900/80 flex flex-col gap-4 bg-zinc-950/20">
          <div className="flex items-center gap-3 px-2">
            <div className="h-9 w-9 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 shrink-0">
              <User className="h-4 w-4" />
            </div>
            <div className="overflow-hidden text-left">
              <p className="text-xs font-bold text-zinc-350 truncate">{admin?.username || 'Administrator'}</p>
              <p className="text-[10px] text-zinc-500 truncate mt-0.5">{admin?.email}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg bg-zinc-900 border border-zinc-850 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all text-xs font-bold uppercase tracking-wider text-zinc-450 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Main admin panels content space */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto max-h-screen">
        {/* Overlay backdrop for mobile when drawer open */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="md:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-xs cursor-pointer"
          />
        )}

        <div className="max-w-7xl mx-auto">{renderContent()}</div>
      </main>
    </div>
  );
}
