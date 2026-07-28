import React, { useState } from 'react';
import { Navbar, TabType } from './components/Navbar';
import { PortfolioHome } from './components/PortfolioHome';
import { TyperacerSingle } from './components/TyperacerSingle';
import { TyperacerMultiplayer } from './components/TyperacerMultiplayer';
import { Leaderboard } from './components/Leaderboard';
import { TemuulenAiChat } from './components/TemuulenAiChat';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('typeracer');

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950 antialiased relative">
      {/* Background subtle radial glow */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.12),rgba(255,255,255,0))] pointer-events-none"></div>

      {/* Navigation Bar */}
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 relative z-10">
        {activeTab === 'portfolio' && (
          <PortfolioHome
            onStartTyperacer={() => setActiveTab('typeracer')}
            onStartMultiplayer={() => setActiveTab('multiplayer')}
            onViewLeaderboard={() => setActiveTab('leaderboard')}
            onOpenChat={() => setActiveTab('ai')}
          />
        )}

        {activeTab === 'typeracer' && (
          <TyperacerSingle
            onViewLeaderboard={() => setActiveTab('leaderboard')}
            onOpenMultiplayer={() => setActiveTab('multiplayer')}
          />
        )}

        {activeTab === 'multiplayer' && (
          <TyperacerMultiplayer
            onBackToSingleplayer={() => setActiveTab('typeracer')}
            onViewLeaderboard={() => setActiveTab('leaderboard')}
          />
        )}

        {activeTab === 'leaderboard' && (
          <Leaderboard onBackToGame={() => setActiveTab('typeracer')} />
        )}

        {activeTab === 'ai' && (
          <div className="space-y-4">
            <div className="text-center max-w-md mx-auto mb-2">
              <h2 className="text-2xl font-black text-slate-100 flex items-center justify-center gap-2">
                <span className="text-emerald-400">🤖</span> Temuulen AI
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Портфолио, сагсан бөмбөг, шатар, Typeracer тоглоом ба бусад зүйлсийн талаар асуултаа асуугаарай!
              </p>
            </div>
            <TemuulenAiChat />
          </div>
        )}
      </main>

      {/* Immersive Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/90 backdrop-blur-md py-4 px-6 text-[10px] text-slate-500 font-mono tracking-wider flex flex-col sm:flex-row justify-between items-center gap-3 relative z-10">
        <div className="flex flex-wrap items-center gap-4 uppercase">
          <span>Temuulen Portfolio & Typeracer v2.1</span>
          <span className="flex items-center gap-1 text-emerald-400/90">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Firestore Real-time Connected
          </span>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <span>VERSION 2.1.0-ALPHA</span>
          <span>LATENCY: 24MS</span>
        </div>
      </footer>
    </div>
  );
}
