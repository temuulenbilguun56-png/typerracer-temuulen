import React from 'react';
import { Trophy, ExternalLink, Users, Bot, Gamepad2, Sparkles } from 'lucide-react';
import { TEMUULEN_PROFILE } from '../data/portfolioData';

export type TabType = 'portfolio' | 'typeracer' | 'multiplayer' | 'leaderboard' | 'ai';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo / Brand */}
        <button
          onClick={() => onTabChange('portfolio')}
          className="flex items-center space-x-2.5 group text-left focus:outline-none"
        >
          <div className="w-9 h-9 rounded-lg bg-emerald-500 text-slate-950 font-black text-lg flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-transform">
            ⌨️
          </div>
          <div>
            <span className="font-black text-slate-100 text-sm sm:text-base tracking-tighter flex items-center gap-1.5">
              <span className="text-emerald-400">TYPERACER</span>
              <span className="text-slate-500 font-light text-xs tracking-widest">PRO</span>
            </span>
            <span className="text-[10px] text-slate-400 block -mt-0.5 font-mono">TEMUULEN PORTFOLIO</span>
          </div>
        </button>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-1.5">
          <button
            onClick={() => onTabChange('portfolio')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'portfolio'
                ? 'bg-slate-800 text-emerald-400 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <span>🏀 Портфолио</span>
          </button>

          <a
            href="https://temuulennn.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
            title="https://temuulennn.vercel.app/ - Шинэ цонхонд нээх"
          >
            <span>⌨️ Typeracer</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          </a>

          <button
            onClick={() => onTabChange('typeracer')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'typeracer'
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)] font-black'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <span>🎮 Тоглох (Single)</span>
          </button>

          <button
            onClick={() => onTabChange('multiplayer')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'multiplayer'
                ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Multiplayer</span>
          </button>

          <button
            onClick={() => onTabChange('leaderboard')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'leaderboard'
                ? 'bg-slate-800 text-amber-400 border border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span>Leaderboard</span>
          </button>

          <button
            onClick={() => onTabChange('ai')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'ai'
                ? 'bg-slate-800 text-indigo-300 border border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            <Bot className="w-3.5 h-3.5 text-indigo-400" />
            <span>Temuulen AI</span>
          </button>
        </nav>

        {/* Right External Vercel Link Button */}
        <div className="flex items-center space-x-2">
          <a
            href={TEMUULEN_PROFILE.vercelLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 shadow-sm hover:shadow-[0_0_12px_rgba(16,185,129,0.3)]"
            title="Typeracer-ийг Vercel дээр шинэ цонхонд нээх"
          >
            <span>Vercel Линк</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          </a>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex items-center justify-around bg-slate-950/95 border-t border-slate-800 px-2 py-2 overflow-x-auto text-xs">
        <button
          onClick={() => onTabChange('portfolio')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activeTab === 'portfolio' ? 'bg-slate-800 text-emerald-400 font-bold border border-emerald-500/30' : 'text-slate-400'
          }`}
        >
          🏀 Портфолио
        </button>
        <a
          href="https://temuulennn.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-1.5 rounded-lg font-extrabold whitespace-nowrap text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-1"
        >
          <span>⌨️ Typeracer</span>
          <ExternalLink className="w-3 h-3 text-emerald-400" />
        </a>
        <button
          onClick={() => onTabChange('typeracer')}
          className={`px-2.5 py-1.5 rounded-lg font-semibold whitespace-nowrap ${
            activeTab === 'typeracer' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-300'
          }`}
        >
          🎮 Single
        </button>
        <button
          onClick={() => onTabChange('multiplayer')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activeTab === 'multiplayer' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400'
          }`}
        >
          ⚔️ Multiplayer
        </button>
        <button
          onClick={() => onTabChange('leaderboard')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activeTab === 'leaderboard' ? 'bg-slate-800 text-amber-300 font-bold border border-amber-500/30' : 'text-slate-400'
          }`}
        >
          🏆 Leaderboard
        </button>
        <button
          onClick={() => onTabChange('ai')}
          className={`px-2.5 py-1.5 rounded-lg whitespace-nowrap ${
            activeTab === 'ai' ? 'bg-indigo-950 text-indigo-300 font-bold border border-indigo-500/30' : 'text-slate-400'
          }`}
        >
          🤖 AI
        </button>
      </div>
    </header>
  );
};
