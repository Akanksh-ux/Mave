import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CheckCircle2, Flame, Plus } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface Habit {
  id: string;
  name: string;
  category: string;
  streak: number;
  bestStreak: number;
  weekChecks: boolean[]; // Mon to Sun
}

export const HabitsTracker: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Stats counters
  const [activeHabits, setActiveHabits] = useState(0);
  const [streakVal, setStreakVal] = useState(0);

  // Habit database
  const [habits, setHabits] = useState<Habit[]>([
    { id: 'h1', name: 'Coding & Leetcode', category: 'Dev', streak: 14, bestStreak: 30, weekChecks: [true, true, true, false, false, false, false] },
    { id: 'h2', name: 'Cardio Sprint Runs', category: 'Health', streak: 5, bestStreak: 12, weekChecks: [true, false, true, false, false, false, false] },
    { id: 'h3', name: 'Hydration checkpoint log', category: 'Health', streak: 7, bestStreak: 24, weekChecks: [true, true, true, true, false, false, false] },
    { id: 'h4', name: 'System Design Mock behavioral prep', category: 'Prep', streak: 3, bestStreak: 8, weekChecks: [true, true, false, false, false, false, false] }
  ]);

  // Heatmap focus selection
  const [focusedHabitId, setFocusedHabitId] = useState<string>('h1');

  // GSAP count up stats
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      gsap.fromTo(
        '.entrance-habits-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );

      // Counters
      const counts = { habits: 0, streak: 0 };
      gsap.to(counts, {
        habits: 4,
        streak: 14,
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: () => {
          setActiveHabits(Math.floor(counts.habits));
          setStreakVal(Math.floor(counts.streak));
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const toggleCheck = (habitId: string, dayIdx: number) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const newChecks = [...h.weekChecks];
        newChecks[dayIdx] = !newChecks[dayIdx];
        
        // Calculate dynamic streak based on changes
        let streak = h.streak;
        if (newChecks[dayIdx]) {
          streak++;
        } else {
          streak = Math.max(0, streak - 1);
        }

        return { ...h, weekChecks: newChecks, streak };
      })
    );
  };

  const getHeatmapColor = (intensity: number) => {
    switch (intensity) {
      case 0: return 'bg-neutral-900 border border-stroke';
      case 1: return 'bg-emerald-950/20 border border-emerald-900/10 text-emerald-400';
      case 2: return 'bg-emerald-900/40 border border-emerald-800/20 text-emerald-300';
      case 3: return 'bg-emerald-700/60 border border-emerald-600/30 text-emerald-250';
      case 4: return 'bg-emerald-500/80 border border-emerald-400/40 text-emerald-100';
      default: return 'bg-neutral-900';
    }
  };

  const currentHabit = habits.find(h => h.id === focusedHabitId) || habits[0];

  return (
    <div ref={containerRef} className="grow flex flex-col gap-6 select-none font-sans text-xs relative pb-20">
      
      {/* Header section */}
      <div className="entrance-habits-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Habits Tracker
          </h1>
          <p className="text-xs text-neutral-400 mt-2">
            Build compounding routines, log daily biometrics, and optimize health indices.
          </p>
        </div>

        <Button variant="accent" size="sm" className="rounded-full cursor-pointer">
          <Plus className="w-3.5 h-3.5" />
          <span>New Habit</span>
        </Button>
      </div>

      {/* Habit counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: 'Active habits tracked', val: activeHabits, desc: 'Current daily routines', color: 'text-sky-400' },
          { label: 'Longest streak active', val: `${streakVal} Days`, desc: 'Coding & Leetcode streak', color: 'text-emerald-400' },
          { label: 'Daily completion rate', val: '82%', desc: 'Productivity health median', color: 'text-rose-400' }
        ].map((stat, idx) => (
          <Card key={idx} className="entrance-habits-anim p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col justify-between hover:scale-102 transition-transform duration-300">
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">{stat.label}</span>
            <div className="mt-3">
              <span className={`text-2xl font-bold font-mono ${stat.color} block`}>{stat.val}</span>
              <span className="text-[9px] text-neutral-500 font-mono mt-1.5 block">{stat.desc}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Split layout: Habit checklist + Intensity Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Habit Checklist (8 columns equivalent) */}
        <div className="entrance-habits-anim col-span-1 lg:col-span-8 flex flex-col gap-6">
          <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-stroke pb-3 mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-sky-400" />
                <h3 className="text-sm font-heading font-semibold text-neutral-100">Weekly Checklist</h3>
              </div>
              <span className="text-[9px] text-neutral-500 font-mono">Select checkboxes to log</span>
            </div>

            <div className="space-y-4">
              {habits.map((habit) => (
                <div
                  key={habit.id}
                  onClick={() => setFocusedHabitId(habit.id)}
                  className={`
                    p-4 rounded-2xl border transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer
                    ${habit.id === focusedHabitId
                      ? 'border-[#89AACC]/20 bg-[#111827]/40'
                      : 'border-stroke/60 bg-[#09090b]/10 hover:border-neutral-800'
                    }
                  `}
                >
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-200">{habit.name}</h4>
                    <div className="flex items-center gap-2 text-[9px] text-neutral-500 mt-1 font-mono">
                      <span>Streak: <span className="text-emerald-400 font-bold">{habit.streak} days</span></span>
                      <span>•</span>
                      <span>Best: {habit.bestStreak} days</span>
                    </div>
                  </div>

                  {/* Week checkboxes */}
                  <div className="flex gap-1.5 font-mono text-[9px] shrink-0">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, dIdx) => (
                      <button
                        key={dIdx}
                        onClick={(e) => {
                          e.stopPropagation(); // Avoid selecting the habit row
                          toggleCheck(habit.id, dIdx);
                        }}
                        className={`
                          w-7 h-7 rounded-lg border flex flex-col items-center justify-center transition-all cursor-pointer
                          ${habit.weekChecks[dIdx]
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-bold'
                            : 'bg-neutral-900 border-stroke text-neutral-500 hover:border-neutral-700'
                          }
                        `}
                      >
                        <span className="text-[7px] block opacity-60">{day}</span>
                        <CheckCircle2 className={`w-3 h-3 mt-0.5 ${habit.weekChecks[dIdx] ? 'block' : 'hidden'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Side: Intensity Heatmap (4 columns equivalent) */}
        <div className="entrance-habits-anim col-span-1 lg:col-span-4 flex flex-col gap-6">
          <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500">
            <div className="flex items-center gap-2 border-b border-stroke pb-3">
              <Flame className="w-4.5 h-4.5 text-rose-500 animate-pulse" />
              <h3 className="text-xs font-heading font-semibold text-neutral-100">Consistency Heatmap</h3>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-neutral-250 truncate">{currentHabit.name}</h4>
              <p className="text-[10px] text-neutral-500 mt-1">30-day habit logging grid.</p>
            </div>

            {/* Grid display */}
            <div className="grid grid-cols-10 gap-1.5 font-mono text-[9px] bg-neutral-950/20 p-3.5 border border-stroke/40 rounded-2xl justify-items-center">
              {Array.from({ length: 30 }).map((_, idx) => {
                // Generate a mockup intensity based on index seed
                const intensitySeed = (idx + currentHabit.streak) % 5;
                return (
                  <div
                    key={idx}
                    className={`w-4 h-4 rounded-[2px] cursor-pointer hover:scale-125 transition-transform ${getHeatmapColor(intensitySeed)}`}
                  />
                );
              })}
            </div>

            <div className="flex justify-between items-center text-[8px] text-neutral-500 pt-2 border-t border-white/5 font-mono uppercase">
              <span>Less</span>
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map(val => (
                  <div key={val} className={`w-2.5 h-2.5 rounded-[2px] ${getHeatmapColor(val)}`} />
                ))}
              </div>
              <span>More</span>
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
};
export default HabitsTracker;
