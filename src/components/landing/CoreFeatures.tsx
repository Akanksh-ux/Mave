import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Flame, Sparkles, Check, ArrowRight, Activity } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { NavLink } from 'react-router-dom';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

export const CoreFeatures: React.FC = () => {
  const chartData = [
    { name: 'M', val: 40 },
    { name: 'T', val: 55 },
    { name: 'W', val: 80 },
    { name: 'T', val: 65 },
    { name: 'F', val: 95 },
  ];

  return (
    <section className="bg-bg py-12 md:py-16 select-none relative z-10 border-t border-neutral-900/60">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6"
        >
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-sans font-semibold">
                Core Features
              </span>
            </div>
            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-heading text-neutral-100 tracking-tight leading-none mb-3">
              Executive <span className="font-display italic">workspace</span>
            </h2>
            {/* Subtext */}
            <p className="text-xs md:text-sm text-muted leading-relaxed font-sans max-w-lg">
              Everything you need to organize your work, schedule, goals, productivity and life from one intelligent workspace.
            </p>
          </div>

          {/* Desktop Button only */}
          <NavLink to="/dashboard" className="hidden md:inline-flex">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="inline-flex items-center justify-center rounded-full p-[1.5px] bg-neutral-800 hover:bg-gradient-to-r hover:from-[#89AACC] hover:to-[#4E85BF] transition-all duration-300 group cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-surface px-5 py-2 text-text-primary text-xs flex items-center gap-2 font-sans font-semibold">
                <span>Explore Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          </NavLink>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          
          {/* Card 1: AI Executive Manager (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-1 md:col-span-7 h-[360px]"
          >
            <Card className="w-full h-full flex flex-col justify-between p-6 relative overflow-hidden group hover:border-[#89AACC]/20 hover:bg-[#111827]/40 cursor-pointer">
              {/* Content */}
              <div className="z-10 max-w-md">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <h3 className="text-base font-heading font-semibold text-neutral-100">
                    AI Executive Manager
                  </h3>
                </div>
                <p className="text-xs text-muted leading-relaxed mb-4">
                  Maven automatically plans your day based on deadlines, meetings, priorities and available focus hours.
                </p>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-300 font-medium">
                  {['AI Planner Timeline', 'Smart Recommendations', 'Priority Ranking', 'Daily Summary'].map((item) => (
                    <div key={item} className="flex items-center gap-1.5 bg-neutral-900/60 border border-neutral-850/50 py-1.5 px-2.5 rounded-lg select-none">
                      <Check className="w-3 h-3 text-sky-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Pill */}
              <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <Badge variant="accent">Open — AI Planner</Badge>
              </div>

              {/* Dashboard widget illustration */}
              <div className="absolute bottom-[-20px] right-4 left-4 h-36 rounded-t-xl bg-[#09090b]/80 border-t border-x border-stroke/60 p-4 transition-all duration-500 group-hover:scale-103 group-hover:border-[#89AACC]/25 overflow-hidden flex flex-col gap-2">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                    <span className="text-[10px] font-mono text-neutral-400">PLANNER TIMELINE</span>
                  </div>
                  <span className="text-[9px] text-neutral-500 font-mono">3 Focus Slots</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] text-neutral-300 bg-neutral-900/60 border border-white/5 p-2 rounded">
                    <span>Deep Work: Vercel Deploy</span>
                    <span className="text-sky-300 font-mono">10:00 AM</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-neutral-300 bg-neutral-900/60 border border-white/5 p-2 rounded">
                    <span>Meeting: Product Design Pitch</span>
                    <span className="text-purple-300 font-mono">03:00 PM</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 2: Smart Calendar (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="col-span-1 md:col-span-5 h-[360px]"
          >
            <Card className="w-full h-full flex flex-col justify-between p-6 relative overflow-hidden group hover:border-[#89AACC]/20 hover:bg-[#111827]/40 cursor-pointer">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-sky-400" />
                  <h3 className="text-base font-heading font-semibold text-neutral-100">
                    Smart Calendar
                  </h3>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Automatic scheduling with intelligent time blocking.
                </p>
              </div>

              {/* Hover Pill */}
              <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <Badge variant="accent">Open — Calendar</Badge>
              </div>

              {/* Preview calendar */}
              <div className="h-44 bg-[#09090b]/80 border border-stroke/60 rounded-xl p-3.5 transition-all duration-500 group-hover:scale-103 group-hover:border-[#89AACC]/25 flex flex-col justify-between">
                <div className="grid grid-cols-5 gap-1.5 text-center font-mono">
                  {['M', 'T', 'W', 'T', 'F'].map((day, idx) => (
                    <div
                      key={day}
                      className={`p-1.5 rounded transition-all duration-300 ${idx === 2 ? 'bg-sky-400/20 text-sky-300 border border-sky-500/20 font-bold scale-105' : 'text-neutral-500'}`}
                    >
                      <span className="text-[9px] block">{day}</span>
                      <span className="text-xs mt-0.5 block">{14 + idx}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-1.5 border-t border-white/5 pt-2.5">
                  <div className="text-[10px] text-neutral-400 flex items-center justify-between">
                    <span>Upcoming: Sync</span>
                    <span className="text-[9px] font-mono text-neutral-500">4:00 PM</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 3: Task Management (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="col-span-1 md:col-span-5 h-[360px]"
          >
            <Card className="w-full h-full flex flex-col justify-between p-6 relative overflow-hidden group hover:border-[#89AACC]/20 hover:bg-[#111827]/40 cursor-pointer">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="w-4 h-4 text-rose-400" />
                  <h3 className="text-base font-heading font-semibold text-neutral-100">
                    Task Management
                  </h3>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Kanban, Timeline and List views powered by AI prioritization.
                </p>
              </div>

              {/* Hover Pill */}
              <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <Badge variant="accent">Open — Tasks</Badge>
              </div>

              {/* Task Preview */}
              <div className="h-44 bg-[#09090b]/80 border border-stroke/60 rounded-xl p-3.5 transition-all duration-500 group-hover:scale-103 group-hover:border-[#89AACC]/25 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-semibold text-neutral-300">DSA roadmap</span>
                  <span className="text-[9px] text-rose-300 font-mono">NOW</span>
                </div>
                <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="accent-gradient h-full rounded-full transition-all duration-1000 w-[64%]" />
                </div>
                <div className="space-y-1.5 border-t border-white/5 pt-2.5 mt-2">
                  <div className="text-[9px] text-neutral-400 flex items-center justify-between">
                    <span>Solve 2 problems</span>
                    <span className="text-neutral-500 font-mono">64% Done</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Card 4: Productivity Analytics (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="col-span-1 md:col-span-7 h-[360px]"
          >
            <Card className="w-full h-full flex flex-col justify-between p-6 relative overflow-hidden group hover:border-[#89AACC]/20 hover:bg-[#111827]/40 cursor-pointer">
              <div className="z-10 max-w-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-sky-400 animate-pulse" />
                  <h3 className="text-base font-heading font-semibold text-neutral-100">
                    Productivity Analytics
                  </h3>
                </div>
                <p className="text-xs text-muted leading-relaxed">
                  Track focus, habits, completion rate and executive performance.
                </p>
              </div>

              {/* Hover Pill */}
              <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <Badge variant="accent">Open — Analytics</Badge>
              </div>

              {/* Charts & KPI illustration */}
              <div className="absolute bottom-[-15px] right-4 left-4 h-40 rounded-t-xl bg-[#09090b]/80 border-t border-x border-stroke/60 p-4 transition-all duration-500 group-hover:scale-103 group-hover:border-[#89AACC]/25 flex gap-4">
                {/* Recharts Mini Line Chart */}
                <div className="w-2/3 h-full flex flex-col justify-between">
                  <span className="text-[9px] font-mono text-neutral-400">WEEKLY SCORE: +18%</span>
                  <div className="h-16 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <Line type="monotone" dataKey="val" stroke="#89AACC" strokeWidth={1.5} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Circular Score */}
                <div className="w-1/3 h-full flex flex-col items-center justify-center border-l border-white/5 pl-4">
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    <svg className="absolute w-full h-full -rotate-90">
                      <circle cx="28" cy="28" r="22" className="stroke-neutral-800 fill-none" strokeWidth="2.5" />
                      <circle cx="28" cy="28" r="22" className="stroke-sky-400 fill-none w-[91%]" strokeWidth="2.5" strokeDasharray={2*Math.PI*22} strokeDashoffset={2*Math.PI*22*(1-91/100)} />
                    </svg>
                    <span className="text-xs font-mono font-bold">91%</span>
                  </div>
                  <span className="text-[8px] text-neutral-500 font-semibold uppercase mt-1">Focus Score</span>
                </div>
              </div>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
