import React from 'react';
import { motion } from 'motion/react';
import { VehicleType } from '../types';

interface TrackPlayer {
  id: string;
  name: string;
  vehicle: VehicleType;
  progress: number; // 0 to 100
  wpm: number;
  isCurrentPlayer?: boolean;
  place?: number;
}

interface TrackVisualizerProps {
  players: TrackPlayer[];
  selectedVehicle?: VehicleType;
  showLanes?: boolean;
}

const VEHICLE_EMOJIS: Record<VehicleType, string> = {
  car: '🏎️',
  rocket: '🚀',
  horse: '🐎'
};

export const TrackVisualizer: React.FC<TrackVisualizerProps> = ({
  players,
  showLanes = true
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl relative overflow-hidden my-4 backdrop-blur-md">
      {/* Finish line flag pattern */}
      <div className="absolute right-6 top-0 bottom-0 w-8 flex flex-col justify-between py-2 opacity-25 pointer-events-none z-0">
        <div className="h-full w-full bg-[radial-gradient(#10b981_1.5px,transparent_1.5px)] [background-size:8px_8px]"></div>
      </div>

      <div className="flex justify-between items-center mb-3 border-b border-slate-800/80 pb-2.5">
        <div className="flex items-center space-x-2 text-xs font-mono tracking-wider font-semibold text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></span>
          <span>START LINE</span>
        </div>
        <div className="text-xs font-mono font-bold text-emerald-400 tracking-wider flex items-center gap-1.5">
          <span>🏁 FINISH LINE (100%)</span>
        </div>
      </div>

      <div className="space-y-3.5 relative z-10">
        {players.map((player, index) => {
          const emoji = VEHICLE_EMOJIS[player.vehicle] || '🏎️';
          const clampedProgress = Math.min(100, Math.max(0, player.progress));

          return (
            <div
              key={player.id || index}
              className={`relative rounded-xl p-3 transition-all ${
                player.isCurrentPlayer
                  ? 'bg-slate-950/90 border border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                  : 'bg-slate-950/60 border border-slate-800/80'
              }`}
            >
              <div className="flex justify-between items-center text-xs md:text-sm mb-1.5 font-medium">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-200 flex items-center gap-1.5">
                    {player.name}
                    {player.isCurrentPlayer && (
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded font-mono font-bold">
                        ТА
                      </span>
                    )}
                  </span>
                  {player.place && (
                    <span className="bg-emerald-500 text-slate-950 font-extrabold text-[10px] px-2 py-0.5 rounded font-mono">
                      #{player.place} ЭЗЭН
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-3 text-slate-400 font-mono text-xs">
                  <span className="text-emerald-400 font-bold">{Math.round(player.wpm)} WPM</span>
                  <span className="text-slate-300 font-semibold">{Math.round(clampedProgress)}%</span>
                </div>
              </div>

              {/* Racetrack lane */}
              <div className="relative h-10 bg-slate-900 rounded-lg border border-slate-800 overflow-hidden flex items-center px-2">
                {/* Track dash line */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-b border-dashed border-slate-800 pointer-events-none"></div>

                {/* Progress fill bar */}
                <div
                  className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-emerald-900/30 via-emerald-500/20 to-emerald-400/40 transition-all duration-300 rounded-l-lg pointer-events-none"
                  style={{ width: `${clampedProgress}%` }}
                ></div>

                {/* Animated Vehicle Icon */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
                  animate={{
                    left: `calc(${clampedProgress}% - 18px)`
                  }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  style={{ minLeft: '4px' }}
                >
                  <span className="text-2xl drop-shadow-[0_0_12px_rgba(16,185,129,0.8)] transform hover:scale-125 transition-transform">
                    {emoji}
                  </span>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
