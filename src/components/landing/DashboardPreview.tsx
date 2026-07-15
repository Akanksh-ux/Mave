import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Sparkles, Target, Activity } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export const DashboardPreview: React.FC = () => {
  const [timerText, setTimerText] = useState('01:24:18');
  const [typedResponse, setTypedResponse] = useState('');
  const [percentGoal, setPercentGoal] = useState(0);
  const [percentProd, setPercentProd] = useState(0);

  // Focus Timer Countdown Tick Simulation
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimerText((prev) => {
        const parts = prev.split(':').map(Number);
        let s = parts[2] - 1;
        let m = parts[1];
        let h = parts[0];

        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          h = 1; m = 24; s = 18; // reset
        }

        return [
          String(h).padStart(2, '0'),
          String(m).padStart(2, '0'),
          String(s).padStart(2, '0'),
        ].join(':');
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, []);

  // AI Chat Typwriter Simulation
  useEffect(() => {
    const fullText = "Based on your deadlines, complete the System Design module before 2 PM, then prepare for tomorrow's interview.";
    let charIndex = 0;
    const typingInterval = setInterval(() => {
      setTypedResponse(fullText.substring(0, charIndex));
      charIndex += 1;
      if (charIndex > fullText.length) {
        setTimeout(() => { charIndex = 0; }, 3000); // Wait and loop
      }
    }, 35);

    return () => clearInterval(typingInterval);
  }, []);

  // Animate progress indicators on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setPercentGoal(78);
      setPercentProd(91);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // Mock charts stats data
  const chartsData = [
    { day: 'M', val: 30 },
    { day: 'T', val: 45 },
    { day: 'W', val: 78 },
    { day: 'T', val: 55 },
    { day: 'F', val: 92 },
    { day: 'S', val: 80 },
    { day: 'S', val: 98 },
  ];

  return (
    <div className="relative w-full max-w-lg aspect-square select-none flex items-center justify-center p-4">
      {/* 3D Dashboard Backdrop Blur Canvas */}
      <motion.div
        animate={{
          boxShadow: [
            '0 0 30px rgba(137, 170, 204, 0.05)',
            '0 0 55px rgba(78, 133, 191, 0.1)',
            '0 0 30px rgba(137, 170, 204, 0.05)',
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full h-full rounded-[32px] border border-white/5 bg-[#111827]/30 backdrop-blur-xl absolute z-0 overflow-hidden"
      />

      {/* Floating Dashboard Widgets Grid */}
      <div className="absolute z-10 w-full h-full p-6 grid grid-cols-12 grid-rows-12 gap-3 text-white font-sans text-xs">
        
        {/* widget 1: AI Planner (Top-left, spans col 0-7, row 0-4) */}
        <motion.div
          whileHover={{ y: -3 }}
          className="col-span-7 row-span-4 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-3.5 flex flex-col justify-between"
        >
          <div className="flex items-center gap-1.5 text-neutral-400 font-semibold uppercase tracking-wider text-[9px]">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>Today's AI Plan</span>
          </div>
          <div className="space-y-2 my-2">
            <div className="flex items-center gap-2 text-neutral-300">
              <span className="w-1.5 h-1.5 bg-rose-400 rounded-full" />
              <span>Finish System Design</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-300">
              <span className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
              <span>Deep Work (2h)</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-300">
              <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
              <span>Team Meeting (3 PM)</span>
            </div>
          </div>
        </motion.div>

        {/* widget 2: Focus Timer (Top-right, spans col 7-12, row 0-3) */}
        <motion.div
          whileHover={{ y: -3 }}
          className="col-span-5 row-span-3 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-3.5 flex flex-col justify-between"
        >
          <div className="flex items-center gap-1.5 text-neutral-400 font-semibold uppercase tracking-wider text-[9px]">
            <Clock className="w-3.5 h-3.5 text-rose-400" />
            <span>Focus Shield</span>
          </div>
          <div className="text-lg font-mono font-bold text-neutral-100 tracking-tight my-1">
            {timerText}
          </div>
          <div className="text-[8px] bg-rose-950/40 text-rose-300 border border-rose-900/30 py-0.5 px-2 rounded-full self-start">
            ACTIVE Focus Block
          </div>
        </motion.div>

        {/* widget 3: Calendar widget (col 0-6, row 4-7) */}
        <motion.div
          whileHover={{ y: -3 }}
          className="col-span-6 row-span-3 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-3.5 flex flex-col justify-between"
        >
          <div className="flex items-center gap-1 text-neutral-400 font-semibold uppercase tracking-wider text-[9px]">
            <Calendar className="w-3.5 h-3.5 text-sky-400" />
            <span>Schedule overview</span>
          </div>
          <div className="grid grid-cols-5 gap-1 my-1 text-center font-mono">
            {['M', 'T', 'W', 'T', 'F'].map((day, idx) => (
              <div
                key={idx}
                className={`py-1 rounded ${idx === 2 ? 'bg-sky-400/20 text-sky-300 font-bold border border-sky-500/20' : 'text-neutral-500'}`}
              >
                <div className="text-[8px]">{day}</div>
                <div className="text-[10px] mt-0.5">{14 + idx}</div>
              </div>
            ))}
          </div>
          <div className="text-[8px] text-neutral-400 truncate">
            Up next: Vercel Sync (4 PM)
          </div>
        </motion.div>

        {/* widget 4: Productivity Score Dial (col 6-12, row 3-7) */}
        <motion.div
          whileHover={{ y: -3 }}
          className="col-span-6 row-span-4 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-3.5 flex items-center justify-between"
        >
          <div>
            <div className="text-[9px] font-semibold text-neutral-400 uppercase tracking-wider">
              Productivity
            </div>
            <div className="text-xl font-bold font-mono text-neutral-100 mt-1">
              {percentProd}%
            </div>
            <div className="text-[8px] text-emerald-400 font-mono mt-2">
              +12% above benchmark
            </div>
          </div>
          
          {/* Progress circle */}
          <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
            <svg className="absolute w-full h-full -rotate-90">
              <circle
                cx="28" cy="28" r="22"
                className="stroke-neutral-800 fill-none"
                strokeWidth="3"
              />
              <circle
                cx="28" cy="28" r="22"
                className="stroke-sky-400 fill-none transition-all duration-1000 ease-out"
                strokeWidth="3"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 * (1 - percentProd / 100)}
              />
            </svg>
            <Activity className="w-4 h-4 text-sky-400" />
          </div>
        </motion.div>

        {/* widget 5: Task Tracker Widget (col 0-5, row 7-10) */}
        <motion.div
          whileHover={{ y: -3 }}
          className="col-span-5 row-span-3 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-3.5 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-neutral-400 font-semibold uppercase tracking-wider">Priorities</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-neutral-500" />
          </div>
          <div>
            <div className="text-lg font-bold font-mono text-neutral-100">8 / 12</div>
            <div className="text-[9px] text-neutral-400 mt-0.5">Tasks Completed</div>
          </div>
          <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden mt-1.5">
            <div
              className="accent-gradient h-full rounded-full transition-all duration-1000"
              style={{ width: `${(8/12)*100}%` }}
            />
          </div>
        </motion.div>

        {/* widget 6: Goal Progress ring (col 5-12, row 7-10) */}
        <motion.div
          whileHover={{ y: -3 }}
          className="col-span-7 row-span-3 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-3.5 flex items-center justify-between"
        >
          <div className="grow min-w-0">
            <div className="flex items-center gap-1.5 text-neutral-400 font-semibold uppercase tracking-wider text-[9px]">
              <Target className="w-3.5 h-3.5 text-rose-400" />
              <span>Current Target</span>
            </div>
            <div className="text-[10px] font-medium text-neutral-200 mt-1 truncate">
              System Design Roadmap
            </div>
            <span className="text-[9px] text-rose-300 font-mono mt-1 block">
              {percentGoal}% milestones complete
            </span>
          </div>

          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="absolute w-full h-full -rotate-90">
              <circle cx="24" cy="24" r="18" className="stroke-neutral-800 fill-none" strokeWidth="2.5" />
              <circle
                cx="24" cy="24" r="18"
                className="stroke-rose-400 fill-none transition-all duration-1000 ease-out"
                strokeWidth="2.5"
                strokeDasharray={2 * Math.PI * 18}
                strokeDashoffset={2 * Math.PI * 18 * (1 - percentGoal / 100)}
              />
            </svg>
            <span className="text-[10px] font-mono text-rose-300 font-bold">{percentGoal}%</span>
          </div>
        </motion.div>

        {/* widget 7: GitHub Heatmap Grid (col 0-7, row 10-12) */}
        <div className="col-span-7 row-span-2 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-2 flex flex-col justify-between">
          <div className="text-[8px] text-neutral-400 font-semibold uppercase tracking-wider">
            Productivity Heatmap
          </div>
          <div className="grid grid-cols-12 gap-0.5 my-1">
            {Array.from({ length: 24 }).map((_, idx) => {
              const opacities = [0.1, 0.25, 0.4, 0.7, 0.9, 0.1, 0.3, 0.5, 0.8, 0.15, 0.45, 0.75];
              const opacityIndex = idx % opacities.length;
              return (
                <div
                  key={idx}
                  className="aspect-square rounded-[1px] hover:scale-125 transition-transform cursor-pointer"
                  style={{
                    backgroundColor: `rgba(137, 170, 204, ${opacities[opacityIndex]})`,
                    border: '1px solid rgba(255,255,255,0.02)',
                  }}
                  title={`Focus block log ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>

        {/* widget 8: Floating Analytics Card line-chart (col 7-12, row 10-12) */}
        <motion.div
          whileHover={{ y: -3 }}
          className="col-span-5 row-span-2 rounded-2xl border border-white/5 bg-surface/50 backdrop-blur-md p-2.5 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between text-[8px] text-neutral-400">
            <span>Weekly Growth</span>
            <span className="text-emerald-400 font-semibold font-mono">+18%</span>
          </div>
          
          <div className="h-6 w-full mt-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartsData}>
                <Line
                  type="monotone"
                  dataKey="val"
                  stroke="#89AACC"
                  strokeWidth={1.5}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Floating AI Chat Preview (Bottom Offset overlay) */}
      <motion.div
        drag
        dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
        whileHover={{ scale: 1.02 }}
        className="absolute bottom-2 left-6 right-6 z-25 p-3.5 rounded-xl border border-white/10 bg-neutral-900/90 backdrop-blur-md shadow-2xl flex flex-col gap-2 cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-1.5">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="font-semibold text-[10px] text-neutral-300">Executive AI Desk</span>
          </div>
          <span className="text-[8px] text-sky-400 bg-sky-950/40 px-2 py-0.5 rounded border border-sky-900/30 uppercase tracking-widest font-mono">
            Active
          </span>
        </div>
        <div>
          <div className="text-[10px] text-neutral-500 font-mono">User prompt:</div>
          <div className="text-[11px] text-neutral-300 font-sans mt-0.5">What should I work on today?</div>
        </div>
        <div className="mt-1">
          <div className="text-[10px] text-sky-300 font-mono flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-sky-400 animate-pulse" />
            <span>AI Suggestion:</span>
          </div>
          <div className="text-[11px] leading-relaxed text-neutral-200 mt-1 font-sans">
            {typedResponse}
            <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-0.5 animate-pulse" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
