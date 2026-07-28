import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { Trophy, RefreshCw, Award, ArrowLeft, Zap, Target } from 'lucide-react';
import { db } from '../lib/firebase';
import { TyperacerScore, VehicleType } from '../types';

interface LeaderboardProps {
  onBackToGame?: () => void;
}

const VEHICLE_EMOJIS: Record<VehicleType, string> = {
  car: '🏎️',
  rocket: '🚀',
  horse: '🐎'
};

export const Leaderboard: React.FC<LeaderboardProps> = ({ onBackToGame }) => {
  const [scores, setScores] = useState<TyperacerScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchScores = async () => {
    setLoading(true);
    setError('');
    try {
      const scoresRef = collection(db, 'typeracer_scores');
      const q = query(scoresRef, orderBy('wpm', 'desc'), limit(10));
      const querySnapshot = await getDocs(q);

      const loadedScores: TyperacerScore[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        loadedScores.push({
          id: doc.id,
          name: data.name || 'Anonymous',
          wpm: data.wpm || 0,
          accuracy: data.accuracy || 100,
          errors: data.errors || 0,
          vehicle: data.vehicle || 'car',
          createdAt: data.createdAt ? data.createdAt.toDate?.() || new Date(data.createdAt) : new Date()
        });
      });

      setScores(loadedScores);
    } catch (err: any) {
      console.error('Error fetching leaderboard:', err);
      setError('Leaderboard мэдээллийг татахад алдаа гарлаа.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScores();
  }, []);

  const getRankBadge = (rank: number) => {
    if (rank === 0) return <span className="text-2xl">🥇</span>;
    if (rank === 1) return <span className="text-2xl">🥈</span>;
    if (rank === 2) return <span className="text-2xl">🥉</span>;
    return <span className="font-mono font-bold text-slate-400">#{rank + 1}</span>;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Leaderboard Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-100 flex items-center gap-2">
              <span className="text-amber-400">🏆</span> TOP 10 LEADERBOARD
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 font-mono">
              Typeracer тэмцээний хамгийн өндөр WPM хурдтай шилдэг тоглогчид
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={fetchScores}
            disabled={loading}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs sm:text-sm font-semibold px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5"
          >
            <RefreshCw className={`w-4 h-4 text-emerald-400 ${loading ? 'animate-spin' : ''}`} />
            <span>Шинэчлэх</span>
          </button>

          {onBackToGame && (
            <button
              onClick={onBackToGame}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Тоглох хэсэг рүү</span>
            </button>
          )}
        </div>
      </div>

      {/* Leaderboard List / Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md">
        {loading ? (
          <div className="p-12 text-center space-y-3 font-mono">
            <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
            <p className="text-sm text-slate-400">Firestore "typeracer_scores"-оос рекордуудыг ачаалж байна...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-400 space-y-2 font-mono">
            <p>{error}</p>
            <button
              onClick={fetchScores}
              className="text-xs text-amber-400 underline font-semibold"
            >
              Дахин оролдох
            </button>
          </div>
        ) : scores.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2 font-mono">
            <Award className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <p className="text-base font-semibold text-slate-300">Одоогоор ямар нэгэн амжилт хадгалагдаагүй байна.</p>
            <p className="text-xs text-slate-500">Анхны рекордыг та тогтоож шилдэг 10-т бичигдээрэй!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {/* Desktop Table Header */}
            <div className="hidden sm:grid grid-cols-12 gap-2 px-6 py-3 bg-slate-950 text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
              <div className="col-span-1 text-center">Байр</div>
              <div className="col-span-4">Тоглогч</div>
              <div className="col-span-2 text-right">WPM</div>
              <div className="col-span-2 text-right">Нарийвчлал</div>
              <div className="col-span-1 text-center">Тээвэр</div>
              <div className="col-span-2 text-right">Огноо</div>
            </div>

            {/* Score List Items */}
            {scores.map((score, idx) => {
              const vehicleEmoji = VEHICLE_EMOJIS[score.vehicle] || '🏎️';
              const dateStr = score.createdAt
                ? new Date(score.createdAt).toLocaleDateString('mn-MN', {
                    month: 'short',
                    day: 'numeric'
                  })
                : 'Одоо';

              return (
                <div
                  key={score.id || idx}
                  className={`p-4 sm:px-6 sm:py-3.5 flex flex-col sm:grid sm:grid-cols-12 gap-2 items-start sm:items-center transition-colors ${
                    idx === 0
                      ? 'bg-amber-500/10 border-l-4 border-amber-400'
                      : idx === 1
                      ? 'bg-slate-800/50 border-l-4 border-slate-400'
                      : idx === 2
                      ? 'bg-slate-800/30 border-l-4 border-amber-700'
                      : 'hover:bg-slate-800/30'
                  }`}
                >
                  {/* Rank */}
                  <div className="sm:col-span-1 flex items-center gap-2 sm:justify-center">
                    {getRankBadge(idx)}
                    <span className="sm:hidden text-xs font-bold text-slate-400 font-mono">Байр</span>
                  </div>

                  {/* Player Name */}
                  <div className="sm:col-span-4 font-bold text-slate-100 flex items-center gap-2">
                    <span className="text-base sm:text-sm font-sans">{score.name}</span>
                    {idx < 3 && (
                      <span className="text-[10px] font-mono font-extrabold uppercase bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                        Top {idx + 1}
                      </span>
                    )}
                  </div>

                  {/* WPM */}
                  <div className="sm:col-span-2 sm:text-right font-mono font-black text-emerald-400 text-lg sm:text-base flex items-center gap-1 sm:justify-end">
                    <Zap className="w-4 h-4 text-emerald-400 sm:hidden" />
                    <span>{score.wpm}</span>
                    <span className="text-xs text-slate-500 font-normal">WPM</span>
                  </div>

                  {/* Accuracy & Errors */}
                  <div className="sm:col-span-2 sm:text-right font-mono text-sm text-slate-300 flex items-center gap-1 sm:justify-end">
                    <Target className="w-3.5 h-3.5 text-amber-400 sm:hidden" />
                    <span>{score.accuracy}%</span>
                    <span className="text-xs text-slate-500">({score.errors} алдаа)</span>
                  </div>

                  {/* Vehicle */}
                  <div className="sm:col-span-1 text-center text-xl sm:text-lg">
                    {vehicleEmoji}
                  </div>

                  {/* Date */}
                  <div className="sm:col-span-2 text-right font-mono text-xs text-slate-500">
                    {dateStr}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
