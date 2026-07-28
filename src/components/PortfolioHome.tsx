import React from 'react';
import { ExternalLink, Trophy, Users, Sparkles, Code2, Heart, Award, ArrowUpRight } from 'lucide-react';
import { TEMUULEN_PROFILE, PORTFOLIO_PROJECTS } from '../data/portfolioData';

interface PortfolioHomeProps {
  onStartTyperacer: () => void;
  onStartMultiplayer: () => void;
  onViewLeaderboard: () => void;
  onOpenChat: () => void;
}

export const PortfolioHome: React.FC<PortfolioHomeProps> = ({
  onStartTyperacer,
  onStartMultiplayer,
  onViewLeaderboard,
  onOpenChat
}) => {
  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Hero Section */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
        {/* Background ambient lighting */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold px-3.5 py-1.5 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>TEMUULEN PORTFOLIO</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-100 tracking-tight leading-tight">
              Сайн уу! Намайг <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-300">Temuulen</span> гэдэг.
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {TEMUULEN_PROFILE.bio}
            </p>

            {/* Hobbies / Tags */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1 font-mono">
              {TEMUULEN_PROFILE.hobbies.map((hobby, i) => (
                <span
                  key={i}
                  className="bg-slate-950 border border-slate-800 text-slate-300 text-xs font-semibold px-3 py-1.5 rounded-xl"
                >
                  {hobby}
                </span>
              ))}
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-4">
              <button
                onClick={onStartTyperacer}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3 rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all flex items-center gap-2 text-sm sm:text-base transform hover:scale-105"
              >
                <span>⌨️ Typeracer Тоглох</span>
              </button>

              <button
                onClick={onStartMultiplayer}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-5 py-3 rounded-2xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all flex items-center gap-2 text-sm sm:text-base"
              >
                <Users className="w-4 h-4" />
                <span>Multiplayer Тэмцээн</span>
              </button>

              <a
                href={TEMUULEN_PROFILE.vercelLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold px-4 py-3 rounded-2xl transition-all flex items-center gap-1.5 text-sm"
              >
                <ExternalLink className="w-4 h-4 text-emerald-400" />
                <span>Vercel дээр нээх</span>
              </a>
            </div>
          </div>

          {/* Avatar / Sports Visual */}
          <div className="shrink-0 relative">
            <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-600 to-indigo-600 p-1 shadow-[0_0_30px_rgba(16,185,129,0.25)] rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="w-full h-full bg-slate-950 rounded-[22px] flex flex-col items-center justify-center p-4 text-center space-y-2">
                <span className="text-5xl sm:text-6xl animate-bounce">🏀</span>
                <span className="font-mono font-black text-xs text-emerald-400 tracking-wider">
                  FUTURE PRO
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-800/80 font-mono">
          {TEMUULEN_PROFILE.stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl text-center">
              <div className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">{stat.value}</div>
              <div className="text-[11px] text-slate-400 font-medium mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Projects Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-black text-slate-100 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-emerald-400" />
            <span>Миний Бүтээсэн Төслүүд</span>
          </h2>

          <button
            onClick={onViewLeaderboard}
            className="text-xs text-amber-400 hover:underline font-mono font-semibold flex items-center gap-1"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Leaderboard Харах</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PORTFOLIO_PROJECTS.map((project) => (
            <div
              key={project.id}
              className={`bg-slate-900/90 border rounded-2xl p-6 transition-all hover:border-slate-700 space-y-3 flex flex-col justify-between backdrop-blur-md ${
                project.featured
                  ? 'border-emerald-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30'
                  : 'border-slate-800'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-3xl">{project.icon}</span>
                  {project.featured && (
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-full">
                      ОНЦЛОХ ТӨСӨЛ
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-100">{project.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">{project.description}</p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex flex-wrap gap-1.5 font-mono">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded-md border border-slate-800">
                      {tag}
                    </span>
                  ))}
                </div>

                {project.id === 'typeracer' ? (
                  <div className="flex gap-2">
                    <button
                      onClick={onStartTyperacer}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs py-2 rounded-xl transition-all shadow-[0_0_12px_rgba(16,185,129,0.2)] text-center"
                    >
                      Шууд Тоглох ⌨️
                    </button>
                    <a
                      href={TEMUULEN_PROFILE.vercelLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-xl transition-colors border border-slate-700"
                      title="Vercel дээр нээх"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Temuulen AI Bot Invitation Banner */}
      <div className="bg-gradient-to-r from-indigo-950/80 via-slate-900 to-emerald-950/80 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl backdrop-blur-md">
        <div className="space-y-2 text-center sm:text-left">
          <h3 className="text-xl font-black text-slate-100 flex items-center justify-center sm:justify-start gap-2">
            <span>🤖 Temuulen AI Туслахтай чатлах</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg">
            Намайг илүү сайн мэдэх эсвэл сагсан бөмбөг, шатар, Typeracer-ийн талаар асуулт байвал AI чатботоос асуугаарай!
          </p>
        </div>

        <button
          onClick={onOpenChat}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-6 py-3 rounded-2xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all text-xs sm:text-sm shrink-0"
        >
          Чат нээх 💬
        </button>
      </div>
    </div>
  );
};
