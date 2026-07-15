import React, { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import {
  Sparkles, Calendar, Flame, Clock, Target, AlertCircle, Plus,
  CheckCircle2, CheckSquare, ArrowUpRight, Activity
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { motion } from 'framer-motion';

interface ExecutiveDashboardProps {
  onOpenCommandBar: () => void;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  onOpenCommandBar,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Count-up stats state
  const [prodScore, setProdScore] = useState(0);
  const [taskComp, setTaskComp] = useState(0);
  const [goalProg, setGoalProg] = useState(0);
  const [focusHrs, setFocusHrs] = useState('0h 00m');

  // AI recommendations typing simulation
  const [aiText, setAiText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Calendar week view expansion
  const [isCalendarExpanded, setIsCalendarExpanded] = useState(false);

  // Initial task items state for checklist simulation
  const [priorities, setPriorities] = useState([
    { id: 'p1', title: 'Complete System Design Roadmap', level: 'High', time: '1h 30m', energy: '⚡⚡⚡', done: false, aiBadge: 'Priority focus block' },
    { id: 'p2', title: 'Solve 2 Leetcode DSA problems', level: 'Medium', time: '45m', energy: '⚡⚡', done: false, aiBadge: 'Highly active load' },
    { id: 'p3', title: 'Review mock interview behavioral prep', level: 'Low', time: '30m', energy: '⚡', done: false }
  ]);

  // GSAP Dashboard Entrance & count-up setup
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Staggered cards entrance
      tl.fromTo(
        '.entrance-card-anim',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.08 }
      );

      // Numerical count-up animator
      const stats = { prod: 0, task: 0, goal: 0 };
      gsap.to(stats, {
        prod: 91,
        task: 18,
        goal: 78,
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: () => {
          setProdScore(Math.floor(stats.prod));
          setTaskComp(Math.floor(stats.task));
          setGoalProg(Math.floor(stats.goal));
        }
      });

      // Focus hours text change trigger
      gsap.delayedCall(0.5, () => {
        setFocusHrs('6h 42m');
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  // AI suggestions typewriter trigger
  useEffect(() => {
    const fullText = "Finish System Design before lunch.\nReschedule Design Review to Thursday.\nTake a 20-minute focus break.\n\nYou're likely to complete everything today.";
    let charIdx = 0;
    setIsTypingComplete(false);

    const typeTimer = setInterval(() => {
      setAiText(fullText.substring(0, charIdx));
      charIdx++;
      if (charIdx > fullText.length) {
        clearInterval(typeTimer);
        setIsTypingComplete(true);
      }
    }, 20);

    return () => clearInterval(typeTimer);
  }, []);

  const toggleTaskDone = (id: string) => {
    setPriorities((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div ref={containerRef} className="grow flex flex-col gap-6 select-none font-sans text-xs">
      
      {/* Dashboard Greeting Header */}
      <div className="entrance-card-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Good Morning 👋
          </h1>
          <p className="text-xs text-neutral-400 mt-2 font-sans">
            You have <span className="text-text-primary font-semibold font-mono">12 tasks</span> today. 3 meetings scheduled. <span className="text-sky-400 font-semibold font-mono">{prodScore}%</span> productivity score. You're ahead of schedule.
          </p>
        </div>

        {/* Quick actions buttons */}
        <div className="flex flex-wrap gap-2.5">
          <Button
            variant="primary"
            size="sm"
            onClick={onOpenCommandBar}
            className="rounded-full py-2 px-4 text-xs font-semibold bg-white text-black hover:bg-neutral-200 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Task</span>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="rounded-full py-2 px-4 text-xs font-semibold cursor-pointer border border-stroke/80"
          >
            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
            <span>Schedule Meeting</span>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="rounded-full py-2 px-4 text-xs font-semibold cursor-pointer border border-stroke/80"
          >
            <Flame className="w-3.5 h-3.5 text-rose-400" />
            <span>Start Focus</span>
          </Button>
          <Button
            variant="accent"
            size="sm"
            onClick={onOpenCommandBar}
            className="rounded-full py-2 px-4 text-xs font-semibold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask Maven</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1: Productivity Score */}
        <Card className="entrance-card-anim p-5 flex items-center justify-between group hover:border-[#89AACC]/20 hover:scale-102 transition-all duration-300">
          <div>
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">Productivity Score</span>
            <div className="text-2xl font-bold font-mono text-neutral-100 mt-2">
              {prodScore}%
            </div>
            <div className="flex items-center gap-1 text-[9px] text-emerald-400 font-mono mt-1.5">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+8% from target</span>
            </div>
          </div>
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="absolute w-full h-full -rotate-90">
              <circle cx="24" cy="24" r="18" className="stroke-neutral-800 fill-none" strokeWidth="2.5" />
              <circle
                cx="24" cy="24" r="18"
                className="stroke-sky-400 fill-none transition-all duration-1000 ease-out"
                strokeWidth="2.5"
                strokeDasharray={2*Math.PI*18}
                strokeDashoffset={2*Math.PI*18*(1-prodScore/100)}
              />
            </svg>
            <Activity className="w-4 h-4 text-sky-400" />
          </div>
        </Card>

        {/* KPI 2: Tasks Completed */}
        <Card className="entrance-card-anim p-5 flex flex-col justify-between group hover:border-[#89AACC]/20 hover:scale-102 transition-all duration-300">
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Tasks Completed</span>
            <CheckSquare className="w-4 h-4 text-neutral-500" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold font-mono text-neutral-100">
              {taskComp} <span className="text-xs text-neutral-500">/ 24</span>
            </div>
            <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden mt-2">
              <div
                className="accent-gradient h-full rounded-full transition-all duration-1000"
                style={{ width: `${(taskComp/24)*100}%` }}
              />
            </div>
          </div>
        </Card>

        {/* KPI 3: Focus Time */}
        <Card className="entrance-card-anim p-5 flex flex-col justify-between group hover:border-[#89AACC]/20 hover:scale-102 transition-all duration-300">
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Focus Time</span>
            <Clock className="w-4 h-4 text-rose-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold font-mono text-neutral-100">
              {focusHrs}
            </div>
            <div className="flex items-center gap-1 text-[9px] text-rose-300/80 font-mono mt-1.5">
              <span>+22% weekly load</span>
            </div>
          </div>
        </Card>

        {/* KPI 4: Goals Progress */}
        <Card className="entrance-card-anim p-5 flex items-center justify-between group hover:border-[#89AACC]/20 hover:scale-102 transition-all duration-300">
          <div>
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Goals Progress</span>
            <div className="text-2xl font-bold font-mono text-neutral-100 mt-2">
              {goalProg}%
            </div>
            <span className="text-[8px] text-neutral-500 font-mono block mt-1.5">Milestone 3 active</span>
          </div>
          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="absolute w-full h-full -rotate-90">
              <circle cx="24" cy="24" r="18" className="stroke-neutral-800 fill-none" strokeWidth="2.5" />
              <circle
                cx="24" cy="24" r="18"
                className="stroke-rose-400 fill-none transition-all duration-1000 ease-out"
                strokeWidth="2.5"
                strokeDasharray={2*Math.PI*18}
                strokeDashoffset={2*Math.PI*18*(1-goalProg/100)}
              />
            </svg>
            <Target className="w-4 h-4 text-rose-400" />
          </div>
        </Card>
      </div>

      {/* Main Grid: Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Priorities & Deadlines */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          
          {/* Today's Priorities */}
          <Card className="entrance-card-anim p-6 bg-surface/50 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-stroke pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Flame className="w-4.5 h-4.5 text-rose-400" />
                <h2 className="text-sm font-heading font-semibold text-neutral-100">
                  Today's Priorities
                </h2>
              </div>
              <Badge variant="secondary">{priorities.filter(p => !p.done).length} Tasks Left</Badge>
            </div>

            <div className="space-y-3">
              {priorities.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTaskDone(task.id)}
                  className={`
                    p-3.5 rounded-xl border transition-all duration-300 hover:scale-[1.01] flex items-center justify-between gap-4 cursor-pointer
                    ${task.done
                      ? 'border-neutral-900 bg-neutral-950/20 opacity-40'
                      : 'border-stroke/60 bg-[#09090b]/30 hover:border-[#89AACC]/20 hover:bg-[#111827]/40'
                    }
                  `}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button className="text-neutral-500 hover:text-sky-400 transition-colors shrink-0">
                      <CheckCircle2 className={`w-4 h-4 ${task.done ? 'text-emerald-400 fill-current' : 'text-neutral-600'}`} />
                    </button>
                    <span className={`text-xs text-neutral-200 truncate font-sans ${task.done ? 'line-through' : ''}`}>
                      {task.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    {task.aiBadge && !task.done && (
                      <span className="hidden sm:inline-block text-[8px] font-mono bg-sky-950/30 text-sky-400 border border-sky-900/30 px-2 py-0.5 rounded uppercase font-semibold tracking-wider">
                        {task.aiBadge}
                      </span>
                    )}
                    <span className="text-[9px] text-neutral-500 font-mono">{task.time}</span>
                    <span className="text-[9px] font-mono">{task.energy}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Deadlines */}
          <Card className="entrance-card-anim p-6 bg-surface/50 backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-stroke pb-3 mb-4">
              <AlertCircle className="w-4.5 h-4.5 text-amber-400" />
              <h2 className="text-sm font-heading font-semibold text-neutral-100">
                Upcoming Deadlines
              </h2>
            </div>
            
            <div className="relative pl-6 space-y-5">
              {/* Vertical connector */}
              <div className="absolute left-[8px] top-2 bottom-2 w-px bg-stroke/60" />

              {/* Deadline 1 */}
              <div className="relative group">
                <span className="absolute left-[-22px] top-1.5 w-2 h-2 rounded-full border border-bg bg-rose-500" />
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 p-3.5 rounded-xl border border-stroke/60 bg-[#09090b]/20 hover:border-[#89AACC]/20 transition-all duration-300">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-neutral-200">System Design Pitch</span>
                      <span className="text-[8px] font-mono bg-rose-950/20 text-rose-300 border border-rose-900/30 px-1.5 py-0.2 rounded font-semibold uppercase tracking-wider">Critical</span>
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-1 font-mono">
                      Due: Tomorrow • Remaining: <span className="text-rose-400 font-bold">14h 12m</span>
                    </div>
                  </div>
                  <div className="text-[10px] text-sky-400 opacity-0 group-hover:opacity-100 transition-opacity font-sans flex items-center gap-1 select-none">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI: complete System Design first</span>
                  </div>
                </div>
              </div>

              {/* Deadline 2 */}
              <div className="relative group">
                <span className="absolute left-[-22px] top-1.5 w-2 h-2 rounded-full border border-bg bg-sky-500" />
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 p-3.5 rounded-xl border border-stroke/60 bg-[#09090b]/20 hover:border-[#89AACC]/20 transition-all duration-300">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-neutral-200">Investor Pitch Deck Review</span>
                      <span className="text-[8px] font-mono bg-sky-950/20 text-sky-300 border border-sky-900/30 px-1.5 py-0.2 rounded font-semibold uppercase tracking-wider">Normal</span>
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-1 font-mono">
                      Due: July 20 • Remaining: <span className="text-sky-300">4 days</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Side: Calendar, AI suggestions, Activity */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          
          {/* Calendar Widget */}
          <Card className="entrance-card-anim p-5 bg-surface/50 backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-stroke pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4.5 h-4.5 text-sky-400" />
                <span className="text-xs font-heading font-semibold text-neutral-100">Weekly Calendar</span>
              </div>
              <button
                onClick={() => setIsCalendarExpanded(!isCalendarExpanded)}
                className="text-[9px] text-sky-400 hover:text-sky-300 transition-colors uppercase font-mono tracking-wider cursor-pointer"
              >
                {isCalendarExpanded ? 'Collapse' : 'Expand'}
              </button>
            </div>

            <div className="grid grid-cols-5 gap-1.5 text-center font-mono">
              {['M', 'T', 'W', 'T', 'F'].map((day, idx) => (
                <div
                  key={day}
                  className={`p-1.5 rounded transition-all duration-300 ${idx === 2 ? 'bg-sky-400/20 text-sky-300 border border-sky-500/20 font-bold scale-105' : 'text-neutral-500'}`}
                >
                  <span className="text-[8px] block">{day}</span>
                  <span className="text-xs mt-0.5 block">{14 + idx}</span>
                </div>
              ))}
            </div>

            {/* Expandable Weekly view simulation */}
            {isCalendarExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="mt-4 pt-4 border-t border-white/5 space-y-2 overflow-hidden"
              >
                <div className="p-2.5 rounded-lg bg-neutral-900 border border-stroke text-[10px] text-neutral-300 flex justify-between">
                  <span>Product Review</span>
                  <span className="text-sky-300 font-mono">11:00 AM</span>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-900 border border-stroke text-[10px] text-neutral-300 flex justify-between">
                  <span>Mock Interview Practice</span>
                  <span className="text-purple-300 font-mono">06:00 PM</span>
                </div>
              </motion.div>
            )}
          </Card>

          {/* AI Recommendations Widget */}
          <Card className="entrance-card-anim p-5 bg-surface/50 backdrop-blur-md relative overflow-hidden">
            <div className="flex items-center gap-2 border-b border-stroke pb-3 mb-4">
              <div className="w-5 h-5 rounded bg-gradient-to-r from-[#89AACC] to-[#4E85BF] flex items-center justify-center font-bold text-black text-[9px] select-none">
                AI
              </div>
              <h2 className="text-xs font-heading font-semibold text-neutral-100">
                Maven AI Suggestions
              </h2>
            </div>
            
            <div className="text-[11px] leading-relaxed text-neutral-300 font-mono whitespace-pre-line bg-neutral-950/20 border border-stroke/40 rounded-xl p-3 min-h-[110px] relative overflow-hidden">
              {aiText}
              {!isTypingComplete && (
                <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-0.5 animate-pulse" />
              )}
            </div>
          </Card>

          {/* Recent Activity Timeline */}
          <Card className="entrance-card-anim p-5 bg-surface/50 backdrop-blur-md">
            <div className="flex items-center gap-2 border-b border-stroke pb-3 mb-4">
              <Activity className="w-4.5 h-4.5 text-neutral-400" />
              <h2 className="text-xs font-heading font-semibold text-neutral-100">
                Recent Activity
              </h2>
            </div>

            <div className="relative pl-5 space-y-4 font-sans text-[10px] text-neutral-400">
              <div className="absolute left-[4px] top-1.5 bottom-1.5 w-px bg-stroke/60" />

              <div className="relative">
                <span className="absolute left-[-21px] top-1 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <div className="flex justify-between items-baseline gap-1.5">
                  <span className="text-neutral-200">Task completed: Static routing specs</span>
                  <span className="text-neutral-500 font-mono text-[8px] shrink-0">15m ago</span>
                </div>
              </div>

              <div className="relative">
                <span className="absolute left-[-21px] top-1 w-1.5 h-1.5 rounded-full bg-indigo-400" />
                <div className="flex justify-between items-baseline gap-1.5">
                  <span className="text-neutral-200">Goal progress: Milestone 2 achieved</span>
                  <span className="text-neutral-500 font-mono text-[8px] shrink-0">2h ago</span>
                </div>
              </div>

              <div className="relative">
                <span className="absolute left-[-21px] top-1 w-1.5 h-1.5 rounded-full bg-purple-400" />
                <div className="flex justify-between items-baseline gap-1.5">
                  <span className="text-neutral-200">Meeting finished: Vercel Sync</span>
                  <span className="text-neutral-500 font-mono text-[8px] shrink-0">4h ago</span>
                </div>
              </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
};
export default ExecutiveDashboard;
