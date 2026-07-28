import React from 'react';
import { VehicleType } from '../types';
import { VEHICLE_OPTIONS } from '../data/portfolioData';

interface VehicleSelectorProps {
  selectedVehicle: VehicleType;
  onSelect: (vehicle: VehicleType) => void;
}

export const VehicleSelector: React.FC<VehicleSelectorProps> = ({
  selectedVehicle,
  onSelect
}) => {
  return (
    <div className="flex flex-col space-y-2 my-3">
      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
        <span>Тээврийн хэрэгсэл сонгох:</span>
      </label>
      <div className="grid grid-cols-3 gap-2.5">
        {VEHICLE_OPTIONS.map((v) => {
          const isSelected = selectedVehicle === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => onSelect(v.id)}
              className={`flex items-center justify-center space-x-2 p-2.5 rounded-xl border text-xs md:text-sm font-medium transition-all ${
                isSelected
                  ? 'bg-amber-500/15 border-amber-500 text-amber-300 shadow-md shadow-amber-500/10 scale-[1.02]'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700'
              }`}
            >
              <span className="text-xl md:text-2xl">{v.emoji}</span>
              <div className="text-left">
                <div className="font-bold">{v.name}</div>
                <div className="text-[10px] text-slate-400 hidden sm:block">
                  {v.speedLabel}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
