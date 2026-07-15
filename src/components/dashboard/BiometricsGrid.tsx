import React, { useState } from 'react';
import { Heart, Moon, Flame, Droplet, Plus, ArrowUpRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export const BiometricsGrid: React.FC = () => {
  const [water, setWater] = useState(1250); // ml
  const [calories, setCalories] = useState(480); // kcal
  const sleepHrs = 7.4;

  const incrementWater = () => {
    setWater((w) => Math.min(w + 250, 4000));
  };

  const incrementCalories = () => {
    setCalories((c) => Math.min(c + 80, 2000));
  };

  return (
    <Card className="w-full flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-950/20 border border-rose-900/30 flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 text-rose-400" />
          </div>
          <div>
            <h2 className="text-base font-heading font-semibold text-neutral-100">
              Biometrics & Health Rings
            </h2>
            <p className="text-xs text-neutral-400 mt-0.5">
              Syncing with Apple Health and Oura Ring
            </p>
          </div>
        </div>
        <Badge variant="success">Synchronized</Badge>
      </div>

      {/* Grid Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Heart Rate Variance */}
        <div className="p-4 rounded-xl border border-neutral-850 bg-neutral-950/20 flex flex-col relative select-none">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Heart Rate (HRV)</span>
            <Heart className="w-4 h-4 text-rose-400" />
          </div>
          <span className="text-2xl font-bold font-mono text-neutral-100 mt-2">
            64 bpm
          </span>
          <span className="text-[10px] text-neutral-400 mt-1">
            Resting: 52 bpm • HRV: 78 ms
          </span>
          <div className="text-[9px] text-emerald-400 font-mono mt-3 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Cardiovascular load optimal</span>
          </div>
        </div>

        {/* Sleep Quality */}
        <div className="p-4 rounded-xl border border-neutral-850 bg-neutral-950/20 flex flex-col relative select-none">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Sleep Efficiency</span>
            <Moon className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-2xl font-bold font-mono text-neutral-100 mt-2">
            {sleepHrs} hrs
          </span>
          <span className="text-[10px] text-neutral-400 mt-1">
            Deep: 2.1 hrs • REM: 1.8 hrs
          </span>
          <div className="text-[9px] text-emerald-400 font-mono mt-3 flex items-center gap-0.5">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Recovery score: 92/100</span>
          </div>
        </div>

        {/* Active Calories */}
        <div className="p-4 rounded-xl border border-neutral-850 bg-neutral-950/20 flex flex-col relative select-none">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Active Energy</span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-2xl font-bold font-mono text-neutral-100">{calories}</span>
            <span className="text-[10px] text-neutral-500 font-mono">/ 700 kcal</span>
          </div>
          <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden mt-1.5">
            <div
              className="bg-gradient-to-r from-orange-400 to-rose-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${(calories/700)*100}%` }}
            />
          </div>
          <button
            onClick={incrementCalories}
            className="mt-3 text-[9px] text-sky-400 hover:text-sky-300 transition-colors flex items-center gap-1 font-sans cursor-pointer self-start"
          >
            <Plus className="w-3 h-3" />
            <span>Log workout details (+80 kcal)</span>
          </button>
        </div>

        {/* Hydration Tracker */}
        <div className="p-4 rounded-xl border border-neutral-850 bg-neutral-950/20 flex flex-col relative select-none">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Water Balance</span>
            <Droplet className="w-4 h-4 text-sky-400" />
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-2xl font-bold font-mono text-neutral-100">{water}</span>
            <span className="text-[10px] text-neutral-500 font-mono">/ 3000 ml</span>
          </div>
          <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden mt-1.5">
            <div
              className="bg-gradient-to-r from-sky-400 to-blue-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(water/3000)*100}%` }}
            />
          </div>
          <button
            onClick={incrementWater}
            className="mt-3 text-[9px] text-sky-400 hover:text-sky-300 transition-colors flex items-center gap-1 font-sans cursor-pointer self-start"
          >
            <Plus className="w-3 h-3" />
            <span>Log water intake (+250ml)</span>
          </button>
        </div>
      </div>
    </Card>
  );
};
