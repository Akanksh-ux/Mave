import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  Calendar, Target, Sparkles, Activity, Clock, ArrowUpRight
} from 'lucide-react';
import { Card } from '../ui/Card';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';

gsap.registerPlugin(ScrollTrigger);

// Mock database for Productivity over 30 Days (Tabs: 7D, 30D, 90D, 1Y)
const chartData30D = [
  { name: 'Day 1', focus: 5.2, tasks: 4, goal: 75 },
  { name: 'Day 5', focus: 6.0, tasks: 6, goal: 78 },
  { name: 'Day 10', focus: 6.5, tasks: 5, goal: 80 },
  { name: 'Day 15', focus: 5.8, tasks: 7, goal: 85 },
  { name: 'Day 20', focus: 7.2, tasks: 8, goal: 91 },
  { name: 'Day 25', focus: 6.8, tasks: 6, goal: 88 },
  { name: 'Day 30', focus: 7.5, tasks: 9, goal: 94 }
];

const chartData7D = [
  { name: 'Mon', focus: 6.0, tasks: 5, goal: 80 },
  { name: 'Tue', focus: 5.5, tasks: 4, goal: 78 },
  { name: 'Wed', focus: 7.2, tasks: 8, goal: 91 },
  { name: 'Thu', focus: 6.5, tasks: 6, goal: 85 },
  { name: 'Fri', focus: 7.8, tasks: 9, goal: 94 },
  { name: 'Sat', focus: 3.0, tasks: 2, goal: 96 },
  { name: 'Sun', focus: 2.5, tasks: 1, goal: 96 }
];

export const ProductivityAnalytics: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'7D' | '30D'>('30D');

  // Interactive statistics state
  const [consistency, setConsistency] = useState(0);
  const [weeklyFocus, setWeeklyFocus] = useState(0);
  const [completionRate, setCompletionRate] = useState(0);
  const [aiFollowed, setAiFollowed] = useState(0);

  // Typewriter briefing state
  const [aiBriefText, setAiBriefText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);

  // Active Goals milestones expanding
  const [expandedGoalId, setExpandedGoalId] = useState<string | null>(null);

  // Mouse mesh gradient coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Heatmap tooltip mock
  const [heatmapTooltip, setHeatmapTooltip] = useState<string | null>(null);

  // Initial datasets
  const activeGoals = [
    { id: 'g1', title: 'System Design Redesign', progress: 78, date: 'July 25', milestones: ['Finalize canvas bounds', 'Optimize CSS layout shaders', 'Verify HLS streams'] },
    { id: 'g2', title: 'DSA Practice routine', progress: 64, date: 'July 30', milestones: ['Review Dynamic programming', 'Solve 15 graphs questions'] },
    { id: 'g3', title: 'Ledger Audit Q2', progress: 92, date: 'July 18', milestones: ['Cross-check SaaS subscriptions', 'Verify Vercel edge invoices'] },
    { id: 'g4', title: 'Cardiovascular run habits', progress: 50, date: 'Aug 05', milestones: ['Achieve 15 mins anaerobic sprint', 'Maintain resting heart limits'] },
    { id: 'g5', title: 'Knowledge document drafts', progress: 30, date: 'Aug 10', milestones: ['Complete Q3 executive briefs', 'Structure Vercel pipeline specs'] }
  ];

  const meetings = [
    { id: 'm1', time: '10:00 AM', title: 'Product Architecture Review', duration: '45m', type: 'Design Sync', priority: 'High', attendees: ['JD', 'Sarah', 'Alex'], pulse: false },
    { id: 'm2', time: '03:15 PM', title: 'Vercel Deployment Pipeline', duration: '30m', type: 'Technical Review', priority: 'High', attendees: ['JD', 'Vercel Core'], pulse: true }, // Pulses since near current time (simulation)
    { id: 'm3', time: '06:00 PM', title: 'Executive Mock Interview', duration: '1h', type: 'Behavioral', priority: 'Medium', attendees: ['JD', 'Advisor'], pulse: false }
  ];

  // Mouse Move listener for Background mesh light
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  // Entrance GSAP count-ups and timeline
  useEffect(() => {
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      // Stagger entrance transitions
      gsap.fromTo(
        '.analytics-card-anim',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }
      );

      // Stagger heatmap grid row-by-row
      gsap.fromTo(
        '.heatmap-row',
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
      );

      // Numbers count up
      const stats = { consistency: 0, focus: 0, completion: 0, ai: 0 };
      gsap.to(stats, {
        consistency: 94,
        focus: 31,
        completion: 96,
        ai: 87,
        duration: 1.6,
        ease: 'power3.out',
        onUpdate: () => {
          setConsistency(Math.floor(stats.consistency));
          setWeeklyFocus(Math.floor(stats.focus));
          setCompletionRate(Math.floor(stats.completion));
          setAiFollowed(Math.floor(stats.ai));
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // AI suggestions briefing typewriter
  useEffect(() => {
    const fullText = "You maintained excellent consistency this week. Completing the remaining interview preparation tasks before Friday will keep you ahead of your monthly goals.";
    let charIdx = 0;
    setIsTypingDone(false);

    const typingTimer = setInterval(() => {
      setAiBriefText(fullText.substring(0, charIdx));
      charIdx++;
      if (charIdx > fullText.length) {
        clearInterval(typingTimer);
        setIsTypingDone(true);
      }
    }, 25);

    return () => clearInterval(typingTimer);
  }, []);

  const getHeatmapColor = (intensity: number) => {
    // 5 intensity levels
    switch (intensity) {
      case 0: return 'bg-neutral-900/60 border border-stroke';
      case 1: return 'bg-sky-950/20 border border-sky-900/10 text-sky-400';
      case 2: return 'bg-sky-900/40 border border-sky-800/20 text-sky-300';
      case 3: return 'bg-sky-700/60 border border-sky-600/30 text-sky-200';
      case 4: return 'bg-sky-500/80 border border-sky-400/40 text-sky-100';
      default: return 'bg-neutral-900';
    }
  };

  const currentChartData = activeTab === '7D' ? chartData7D : chartData30D;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="grow flex flex-col gap-8 relative select-none font-sans text-xs pb-20"
    >
      {/* Background Mesh Gradient Light Overlay */}
      <div
        className="pointer-events-none absolute rounded-full opacity-35 z-0 blur-[120px] transition-all duration-300"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(137, 170, 204, 0.08) 0%, rgba(78, 133, 191, 0.03) 70%, transparent 100%)',
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Floating particles background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-20">
        <div className="absolute top-[20%] left-[10%] w-2 h-2 bg-sky-400 rounded-full animate-widget-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-[50%] right-[15%] w-3 h-3 bg-purple-400 rounded-full animate-widget-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[20%] left-[40%] w-1.5 h-1.5 bg-rose-400 rounded-full animate-widget-float" style={{ animationDelay: '4s' }} />
      </div>

      {/* Header title */}
      <div className="analytics-card-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Productivity Analytics
          </h1>
          <p className="text-xs text-neutral-400 mt-2">
            AI-driven biometrics audits, time blocking consistency, and goal metrics.
          </p>
        </div>
      </div>

      {/* 1. Main Performance Section: Chart & stacked KPI cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
        
        {/* Main Chart Card (8 cols) */}
        <div className="analytics-card-anim col-span-1 lg:col-span-8 flex">
          <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md w-full flex flex-col justify-between hover:border-[#89AACC]/20 hover:scale-[1.005] transition-all duration-500">
            <div>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                  <h3 className="text-sm font-heading font-semibold text-neutral-100">
                    Productivity Overview
                  </h3>
                  <p className="text-[10px] text-neutral-500 mt-1">
                    Track your performance over the last 30 days.
                  </p>
                </div>
                
                {/* Tabs */}
                <div className="flex gap-1.5 bg-neutral-900 border border-stroke p-1 rounded-xl">
                  {(['7D', '30D'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold tracking-wider font-mono cursor-pointer transition-colors ${
                        activeTab === tab ? 'bg-stroke text-white' : 'text-neutral-500 hover:text-white'
                      }`}
                    >
                      {tab === '7D' ? '7 Days' : '30 Days'}
                    </button>
                  ))}
                  <button className="px-3 py-1.5 text-neutral-500 cursor-not-allowed text-[10px] font-semibold tracking-wider font-mono" disabled>90D</button>
                  <button className="px-3 py-1.5 text-neutral-500 cursor-not-allowed text-[10px] font-semibold tracking-wider font-mono" disabled>1Y</button>
                </div>
              </div>

              {/* Line Chart */}
              <div className="h-60 w-full select-none">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={currentChartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#89AACC" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="#89AACC" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#1f2937" strokeDasharray="3 3" opacity={0.2} vertical={false} />
                    <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#6b7280" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#111827',
                        borderColor: '#1f2937',
                        borderRadius: '8px',
                        color: '#f9fafb',
                        fontFamily: 'monospace',
                        fontSize: '10px',
                      }}
                    />
                    <Line type="monotone" dataKey="focus" stroke="#89AACC" strokeWidth={2} name="Focus Hours" dot={false} />
                    <Line type="monotone" dataKey="tasks" stroke="#f43f5e" strokeWidth={1.5} name="Tasks Completed" dot={false} />
                    <Line type="monotone" dataKey="goal" stroke="#10b981" strokeWidth={1.5} name="Goal Completion" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-6">
              <div>
                <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Average Productivity</span>
                <div className="text-xl font-bold font-mono text-neutral-100 mt-1">91%</div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-emerald-400 font-mono font-bold flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>↑ 12% this month</span>
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Stacked KPI Cards (4 cols) */}
        <div className="analytics-card-anim col-span-1 lg:col-span-4 flex flex-col gap-6">
          
          {/* Card 1: Consistency Score */}
          <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md grow flex items-center justify-between group hover:border-[#89AACC]/20 hover:scale-[1.01] transition-all duration-300">
            <div>
              <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">Consistency Score</span>
              <div className="text-2xl font-bold font-mono text-neutral-100 mt-2">
                {consistency}%
              </div>
              <span className="text-[9px] text-neutral-500 block mt-1.5">Streak active</span>
            </div>
            
            {/* Circle progress ring */}
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              <svg className="absolute w-full h-full -rotate-90">
                <circle cx="24" cy="24" r="18" className="stroke-neutral-800 fill-none" strokeWidth="2.5" />
                <circle
                  cx="24" cy="24" r="18"
                  className="stroke-sky-400 fill-none transition-all duration-1000 ease-out"
                  strokeWidth="2.5"
                  strokeDasharray={2*Math.PI*18}
                  strokeDashoffset={2*Math.PI*18*(1-consistency/100)}
                />
              </svg>
              <Activity className="w-4 h-4 text-sky-400" />
            </div>
          </Card>

          {/* Card 2: Weekly Focus */}
          <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md grow flex flex-col justify-between group hover:border-[#89AACC]/20 hover:scale-[1.01] transition-all duration-300">
            <div className="flex justify-between items-start">
              <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Weekly Focus</span>
              <span className="text-[9px] text-emerald-400 font-mono font-bold">+18% vs median</span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold font-mono text-neutral-100">
                {weeklyFocus} Hours
              </div>
              <div className="h-8 w-full mt-2 select-none">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData7D.slice(0, 5)}>
                    <defs>
                      <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#89AACC" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#89AACC" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="focus" stroke="#89AACC" strokeWidth={1.5} fill="url(#focusGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Card>
        </div>

      </div>

      {/* 2. Consistency Heatmap (Full Width) */}
      <div className="analytics-card-anim relative z-10 w-full">
        <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500">
          <div>
            <h3 className="text-sm font-heading font-semibold text-neutral-100">
              Consistency Heatmap
            </h3>
            <p className="text-[10px] text-neutral-500 mt-1">
              Daily productivity logs across the past year.
            </p>
          </div>

          {/* Grid blocks */}
          <div className="flex flex-col gap-1 overflow-x-auto pb-2 no-scrollbar">
            {/* Render 7 rows representing days of week */}
            {Array.from({ length: 7 }).map((_, rIdx) => (
              <div key={rIdx} className="heatmap-row flex gap-1 justify-start">
                {Array.from({ length: 52 }).map((_, cIdx) => {
                  const daySeed = (rIdx + cIdx * 7) % 5;
                  return (
                    <div
                      key={cIdx}
                      onMouseEnter={() => setHeatmapTooltip(`July ${12 + (rIdx + cIdx * 7) % 30} • ${2 + daySeed} Tasks completed`)}
                      onMouseLeave={() => setHeatmapTooltip(null)}
                      className={`w-3.5 h-3.5 rounded-[2px] transition-all duration-300 hover:scale-125 cursor-pointer ${getHeatmapColor(daySeed)}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-[10px] text-neutral-500 pt-2 border-t border-white/5">
            <span>Less productive</span>
            <div className="flex gap-1">
              {[0, 1, 2, 3, 4].map(val => (
                <div key={val} className={`w-3 h-3 rounded-[2px] ${getHeatmapColor(val)}`} />
              ))}
            </div>
            <span>More productive</span>
          </div>

          {/* Hover tooltips */}
          {heatmapTooltip && (
            <div className="text-[9px] font-mono text-sky-300 bg-sky-950/20 border border-sky-900/30 px-3 py-1 rounded self-start mt-2">
              {heatmapTooltip}
            </div>
          )}
        </Card>
      </div>

      {/* 3. Weekly Report (Split Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Left: Executive Summary (Glass card) */}
        <div className="analytics-card-anim col-span-1 lg:col-span-6 flex">
          <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md w-full flex flex-col justify-between group hover:border-[#89AACC]/20 transition-all duration-500">
            <div>
              <h3 className="text-sm font-heading font-semibold text-neutral-100 border-b border-stroke pb-3 mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Executive Summary</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-4 select-none mb-6">
                <div className="p-3 bg-neutral-950/20 border border-stroke/60 rounded-xl">
                  <span className="text-[9px] text-neutral-500 uppercase tracking-widest block">Tasks Completed</span>
                  <span className="text-xl font-bold font-mono text-neutral-150 mt-1 block">46</span>
                </div>
                <div className="p-3 bg-neutral-950/20 border border-stroke/60 rounded-xl">
                  <span className="text-[9px] text-neutral-500 uppercase tracking-widest block">Meetings Scheduled</span>
                  <span className="text-xl font-bold font-mono text-neutral-150 mt-1 block">8</span>
                </div>
                <div className="p-3 bg-neutral-950/20 border border-stroke/60 rounded-xl">
                  <span className="text-[9px] text-neutral-500 uppercase tracking-widest block">Goals Achieved</span>
                  <span className="text-xl font-bold font-mono text-neutral-150 mt-1 block">5</span>
                </div>
                <div className="p-3 bg-neutral-950/20 border border-stroke/60 rounded-xl">
                  <span className="text-[9px] text-neutral-500 uppercase tracking-widest block">Habits Streak</span>
                  <span className="text-xl font-bold font-mono text-emerald-400 mt-1 block">14 days</span>
                </div>
              </div>
            </div>

            {/* AI Summary Typwriter */}
            <div className="p-4 rounded-xl border border-sky-950/30 bg-sky-950/15">
              <span className="text-[9px] font-mono text-sky-400 uppercase tracking-widest block font-semibold mb-1">
                AI executive briefing
              </span>
              <p className="text-[11px] leading-relaxed text-neutral-300 font-mono">
                {aiBriefText}
                {!isTypingDone && (
                  <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-0.5 animate-pulse" />
                )}
              </p>
            </div>
          </Card>
        </div>

        {/* Right: Weekly Breakdown (Animated horizontal bars) */}
        <div className="analytics-card-anim col-span-1 lg:col-span-6 flex">
          <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md w-full flex flex-col justify-between group hover:border-[#89AACC]/20 transition-all duration-500">
            <div>
              <h3 className="text-sm font-heading font-semibold text-neutral-100 border-b border-stroke pb-3 mb-4">
                Weekly Breakdown
              </h3>
              
              <div className="space-y-4">
                {[
                  { name: 'Planning', hrs: 4, pct: 40, color: 'bg-sky-400' },
                  { name: 'Deep Work', hrs: 18, pct: 90, color: 'bg-rose-400' },
                  { name: 'Meetings', hrs: 5, pct: 50, color: 'bg-amber-400' },
                  { name: 'Learning', hrs: 6, pct: 60, color: 'bg-purple-400' },
                  { name: 'Health', hrs: 4, pct: 40, color: 'bg-emerald-400' },
                  { name: 'Personal', hrs: 2, pct: 20, color: 'bg-neutral-500' }
                ].map((item) => (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] text-neutral-400">
                      <span>{item.name}</span>
                      <span className="font-mono text-neutral-500">{item.hrs}h ({item.pct}%)</span>
                    </div>
                    <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

      </div>

      {/* 4. Monthly Performance (Four cards statistics grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
        {[
          { name: 'Completion Rate', value: `${completionRate}%`, desc: 'Target: 95% threshold', color: 'text-sky-400' },
          { name: 'Average Focus Session', value: '2h 18m', desc: 'Baseline: 2h limit', color: 'text-rose-400' },
          { name: 'Meetings Managed', value: '24', desc: 'Optimal spacing schedule', color: 'text-purple-400' },
          { name: 'AI Recommendations Followed', value: `${aiFollowed}%`, desc: 'Maven index score', color: 'text-emerald-400' }
        ].map((stat, idx) => (
          <Card
            key={idx}
            className="analytics-card-anim p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col justify-between group hover:border-[#89AACC]/20 hover:scale-102 hover:shadow-xl transition-all duration-300"
          >
            <div>
              <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">
                {stat.name}
              </span>
              <div className={`text-2xl font-bold font-mono ${stat.color} mt-2.5`}>
                {stat.value}
              </div>
            </div>
            <span className="text-[9px] text-neutral-500 font-mono mt-3 block">{stat.desc}</span>
          </Card>
        ))}
      </div>

      {/* 5. Upcoming Meetings & Focus Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
        
        {/* Meetings Timeline */}
        <div className="analytics-card-anim col-span-1 lg:col-span-7 flex">
          <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md w-full flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500">
            <div className="flex items-center gap-2 border-b border-stroke pb-3 mb-2">
              <Calendar className="w-4.5 h-4.5 text-sky-400" />
              <h2 className="text-sm font-heading font-semibold text-neutral-100">
                Upcoming Meetings
              </h2>
            </div>

            <div className="relative pl-6 space-y-4">
              <div className="absolute left-[8px] top-1.5 bottom-1.5 w-px bg-stroke/60" />

              {meetings.map((meet) => (
                <div key={meet.id} className="relative group">
                  <span className={`absolute left-[-22px] top-1.5 w-2 h-2 rounded-full border border-bg ${meet.priority === 'High' ? 'bg-rose-500' : 'bg-sky-500'}`} />
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-3 rounded-xl bg-[#09090b]/40 border border-stroke/60 hover:border-neutral-800 hover:bg-neutral-900/10 transition-all">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-neutral-200">{meet.title}</span>
                        <span className="text-[8px] font-mono text-neutral-500">{meet.type}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[9px] text-neutral-400 mt-1 font-mono">
                        <Clock className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{meet.time} ({meet.duration})</span>
                        <span>•</span>
                        <span>{meet.attendees.join(', ')}</span>
                      </div>
                    </div>

                    <button
                      className={`
                        py-1.5 px-3 rounded-full text-[10px] font-sans font-semibold border transition-all cursor-pointer
                        ${meet.pulse
                          ? 'bg-sky-950/20 text-sky-400 border-sky-900/50 animate-pulse'
                          : 'bg-neutral-900 border-stroke text-neutral-400 hover:bg-neutral-800'
                        }
                      `}
                    >
                      Join Meeting
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Focus Performance */}
        <div className="analytics-card-anim col-span-1 lg:col-span-5 flex">
          <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md w-full flex flex-col justify-between group hover:border-[#89AACC]/20 transition-all duration-500">
            <div className="flex items-center gap-2 border-b border-stroke pb-3 mb-4">
              <Clock className="w-4.5 h-4.5 text-rose-400" />
              <h2 className="text-sm font-heading font-semibold text-neutral-100">
                Focus Performance
              </h2>
            </div>

            <div className="space-y-4">
              {/* Pomodoro sessions */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-950/20 border border-stroke/60">
                <div>
                  <span className="text-[9px] text-neutral-500 uppercase tracking-widest">Pomodoro Count</span>
                  <div className="text-base font-bold font-mono text-neutral-200 mt-0.5">8 / 10 sessions</div>
                </div>
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <svg className="absolute w-full h-full -rotate-90">
                    <circle cx="20" cy="20" r="16" className="stroke-neutral-800 fill-none" strokeWidth="2" />
                    <circle cx="20" cy="20" r="16" className="stroke-sky-400 fill-none" strokeWidth="2" strokeDasharray={2*Math.PI*16} strokeDashoffset={2*Math.PI*16*(1-0.8)} />
                  </svg>
                  <span className="text-[9px] font-mono font-bold">80%</span>
                </div>
              </div>

              {/* Bar stats */}
              <div className="space-y-3 font-sans text-xs">
                {[
                  { label: 'Deep Work Hours', val: '24h', pct: 75 },
                  { label: 'Interruptions count', val: '3', pct: 15 },
                  { label: 'Longest Focus Session', val: '3h 12m', pct: 90 }
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] text-neutral-400">
                      <span>{bar.label}</span>
                      <span className="font-mono text-neutral-200 font-semibold">{bar.val}</span>
                    </div>
                    <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-sky-400 h-full rounded-full" style={{ width: `${bar.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

      </div>

      {/* 6. Goal Progress (Large progress visualizer of 5 active goals) */}
      <div className="analytics-card-anim relative z-10 w-full">
        <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500">
          <div className="flex items-center gap-2 border-b border-stroke pb-3">
            <Target className="w-4.5 h-4.5 text-rose-400 animate-pulse" />
            <h3 className="text-sm font-heading font-semibold text-neutral-100">
              Active Goals Roadmap
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {activeGoals.map((goal) => {
              const isExpanded = expandedGoalId === goal.id;
              return (
                <div
                  key={goal.id}
                  onMouseEnter={() => setExpandedGoalId(goal.id)}
                  onMouseLeave={() => setExpandedGoalId(null)}
                  className="p-4 rounded-2xl bg-neutral-950/20 border border-stroke/60 hover:border-[#89AACC]/20 transition-all duration-300 flex flex-col justify-between h-48 relative overflow-hidden"
                >
                  <div>
                    <span className="text-[9px] text-neutral-500 font-mono">Due: {goal.date}</span>
                    <h4 className="text-xs font-semibold text-neutral-200 mt-1 truncate leading-tight">
                      {goal.title}
                    </h4>
                  </div>

                  {/* Circle ring */}
                  <div className="relative w-12 h-12 flex items-center justify-center self-center my-2">
                    <svg className="absolute w-full h-full -rotate-90">
                      <circle cx="24" cy="24" r="18" className="stroke-neutral-800 fill-none" strokeWidth="2.5" />
                      <circle
                        cx="24" cy="24" r="18"
                        className="stroke-rose-400 fill-none"
                        strokeWidth="2.5"
                        strokeDasharray={2*Math.PI*18}
                        strokeDashoffset={2*Math.PI*18*(1-goal.progress/100)}
                      />
                    </svg>
                    <span className="text-[9px] font-mono font-bold text-neutral-200">{goal.progress}%</span>
                  </div>

                  {/* Expanded Milestone popup */}
                  {isExpanded && (
                    <div className="absolute inset-0 bg-[#111827]/95 border border-[#89AACC]/15 p-3 flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] font-mono text-sky-300 uppercase tracking-widest font-semibold">Milestones</span>
                        <ul className="space-y-1.5 mt-2">
                          {goal.milestones.map((ms, msIdx) => (
                            <li key={msIdx} className="text-[9px] text-neutral-300 flex items-start gap-1 leading-tight">
                              <span className="w-1 h-1 rounded-full bg-sky-400 mt-1 shrink-0" />
                              <span>{ms}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* 7. AI insights (Staggered recommendation cards) */}
      <div className="analytics-card-anim relative z-10 w-full">
        <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500">
          <div className="flex items-center gap-2 border-b border-stroke pb-3 mb-2">
            <Sparkles className="w-4.5 h-4.5 text-sky-400" />
            <h2 className="text-sm font-heading font-semibold text-neutral-100">
              AI Executive Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { text: "You're most productive between 9 AM and 12 PM.", detail: "Based on biometric Oura recovery peaks." },
              { text: "Tuesday meetings reduce your focus by 22%.", detail: "Recommend blocking a 2-hour buffer slot." },
              { text: "Move interview preparation to mornings.", detail: "Improves cognitive performance retention." },
              { text: "Completing two additional DSA problems today will keep you ahead of schedule.", detail: "Saves 1.5 days on System Design milestones." }
            ].map((insight, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl border border-stroke/60 bg-[#09090b]/40 hover:border-[#89AACC]/20 transition-all duration-300 flex gap-3 select-none"
              >
                <div className="p-2 rounded-lg bg-neutral-900 border border-stroke flex items-center justify-center shrink-0 max-h-max self-start text-sky-400 group-hover:text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-neutral-200">
                    {insight.text}
                  </h4>
                  <p className="text-[10px] text-neutral-500 mt-1">
                    {insight.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

    </div>
  );
};
export default ProductivityAnalytics;
