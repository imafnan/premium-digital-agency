'use client';

import React, { useEffect, useState } from 'react';
import { Layers, Briefcase, Users, Star, MessageSquare, AlertCircle } from 'lucide-react';
import { StatsData } from '../../types';
import { getAdminStats } from '../../services/api';

interface OverviewProps {
  onSelectTab: (tab: string) => void;
}

export const Overview: React.FC<OverviewProps> = ({ onSelectTab }) => {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getAdminStats();
        setStats(data);
      } catch (error) {
        console.error('Failed to load stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col gap-6 select-none animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-32 bg-zinc-900/50 rounded-xl border border-zinc-800" />
          ))}
        </div>
        <div className="h-64 bg-zinc-900/50 rounded-xl border border-zinc-800" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Services',
      value: stats?.totalServices || 0,
      icon: <Layers className="h-5 w-5 text-[#10b981]" />,
      bg: 'bg-emerald-500/5',
      border: 'border-emerald-500/10',
      tab: 'services',
    },
    {
      title: 'Total Projects',
      value: stats?.totalProjects || 0,
      icon: <Briefcase className="h-5 w-5 text-[#10b981]" />,
      bg: 'bg-emerald-500/5',
      border: 'border-emerald-500/10',
      tab: 'projects',
    },
    {
      title: 'Team Members',
      value: stats?.totalTeamMembers || 0,
      icon: <Users className="h-5 w-5 text-[#10b981]" />,
      bg: 'bg-emerald-500/5',
      border: 'border-emerald-500/10',
      tab: 'team',
    },
    {
      title: 'Total Reviews',
      value: stats?.totalReviews || 0,
      icon: <Star className="h-5 w-5 text-[#10b981]" />,
      bg: 'bg-emerald-500/5',
      border: 'border-emerald-500/10',
      tab: 'reviews',
    },
    {
      title: 'Total Messages',
      value: stats?.totalMessages || 0,
      icon: <MessageSquare className="h-5 w-5 text-[#10b981]" />,
      bg: 'bg-emerald-500/5',
      border: 'border-emerald-500/10',
      tab: 'messages',
    },
  ];

  return (
    <div className="flex flex-col gap-8 select-none text-left">
      <div>
        <h2 className="text-xl font-bold text-white tracking-wide">Overview Statistics</h2>
        <p className="text-zinc-500 text-xs sm:text-sm mt-0.5">Real-time status summaries of database assets and records.</p>
      </div>

      {/* Stats counter list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => onSelectTab(card.tab)}
            className={`cursor-pointer group p-5 rounded-xl border ${card.border} ${card.bg} glass-panel hover:border-[#10b981]/30 transition-all`}
          >
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{card.title}</span>
              <div className="h-9 w-9 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center shadow">
                {card.icon}
              </div>
            </div>
            <p className="text-2xl font-bold text-zinc-100 mt-4 group-hover:text-[#10b981] transition-colors">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Review details card alerts */}
      {stats && stats.pendingReviews > 0 && (
        <div
          onClick={() => onSelectTab('reviews')}
          className="flex items-center gap-4 p-4 rounded-xl border border-[#10b981]/20 bg-[#10b981]/5 text-zinc-200 cursor-pointer hover:bg-[#10b981]/10 transition-colors"
        >
          <div className="h-10 w-10 rounded-full bg-[#10b981]/15 flex items-center justify-center text-[#10b981] shrink-0 animate-pulse">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-zinc-100">Pending Reviews Waiting Action</h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              You have <span className="text-[#10b981] font-bold">{stats.pendingReviews} pending reviews</span> from customers. Click here to approve or reject them.
            </p>
          </div>
        </div>
      )}

      {/* Quick panel list */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Review Card detail */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-6 glass-panel flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h3 className="font-bold text-sm sm:text-base text-zinc-100 uppercase tracking-wider">Reviews Breakdown</h3>
            <span className="text-[10px] px-2 py-0.5 rounded border border-emerald-500/20 bg-emerald-500/5 text-[#10b981] font-semibold">Live status</span>
          </div>
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Approved Reviews (Shown)</span>
              <span className="font-bold text-zinc-200">{stats?.approvedReviews || 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Pending Approval</span>
              <span className="font-bold text-[#10b981]">{stats?.pendingReviews || 0}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Hidden Reviews</span>
              <span className="font-bold text-zinc-200">{(stats?.totalReviews || 0) - (stats?.approvedReviews || 0) - (stats?.pendingReviews || 0)}</span>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/10 p-6 glass-panel flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h3 className="font-bold text-sm sm:text-base text-zinc-100 uppercase tracking-wider">System Info</h3>
            <span className="text-[10px] px-2 py-0.5 rounded border border-zinc-700 bg-zinc-800 text-zinc-400 font-semibold">v1.0.0</span>
          </div>
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Database Engine</span>
              <span className="font-semibold text-zinc-350">MongoDB Atlas / Mongoose</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Image Uploads</span>
              <span className="font-semibold text-zinc-350">Cloudinary / Local Uploads fallback</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-400">Server Environment</span>
              <span className="font-semibold text-zinc-350">Node.js / Express</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
