import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Target, Award, Trophy } from 'lucide-react';
import { Card } from '../ui/Card';

interface Goal {
  id: string;
  title: string;
  progress: number;
  date: string;
  milestones: string[];
}

export const GoalsWorkspace: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Stats counts
  const [totalGoals, setTotalGoals] = useState(0);
  const [activeGoals, setActiveGoals] = useState(0);
  const [streakVal, setStreakVal] = useState(0);

  // Expanding goal milestones state
  const [expandedGoalId, setExpandedGoalId] = useState<string | null>(null);

  const goalsData: Goal[] = [
    { id: 'g1', title: 'System Design Redesign', progress: 78, date: 'July 25', milestones: ['Finalize canvas bounds', 'Optimize CSS layout shaders', 'Verify HLS streams'] },
    { id: 'g2', title: 'DSA Practice routine', progress: 64, date: 'July 30', milestones: ['Review Dynamic programming', 'Solve 15 graphs questions'] },
    { id: 'g3', title: 'Ledger Audit Q2', progress: 92, date: 'July 18', milestones: ['Cross-check SaaS subscriptions', 'Verify Vercel edge invoices'] },
    { id: 'g4', title: 'Cardiovascular run habits', progress: 50, date: 'Aug 05', milestones: ['Achieve 15 mins anaerobic sprint', 'Maintain resting heart limits'] },
    { id: 'g5', title: 'Knowledge document drafts', progress: 30, date: 'Aug 10', milestones: ['Complete Q3 executive briefs', 'Structure Vercel pipeline specs'] }
  ];

  const achievements = [
    { title: 'Focus Mastery', desc: 'Maintained 4+ focus hours daily for 10 days.', date: 'Unlocked Jul 14' },
    { title: 'Task Destroyer', desc: 'Completed 20+ tasks within a single week.', date: 'Unlocked Jul 12' },
    { title: 'Early Riser', desc: 'Logged first task checkpoint before 8 AM.', date: 'Unlocked Jul 10' }
  ];

  // GSAP count up stats
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      gsap.fromTo(
        '.entrance-goals-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );

      // Counters
      const counts = { total: 0, active: 0, streak: 0 };
      gsap.to(counts, {
        total: 12,
        active: 5,
        streak: 14,
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: () => {
          setTotalGoals(Math.floor(counts.total));
          setActiveGoals(Math.floor(counts.active));
          setStreakVal(Math.floor(counts.streak));
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grow flex flex-col gap-6 select-none font-sans text-xs relative pb-20">
      
      {/* Header section */}
      <div className="entrance-goals-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Goals Workspace
          </h1>
          <p className="text-xs text-neutral-400 mt-2">
            Track active product roadmaps, milestones schedules, and biometric habit targets.
          </p>
        </div>
      </div>

      {/* Goal statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: 'Total goals tracked', val: totalGoals, desc: 'Across workspace projects', color: 'text-sky-400' },
          { label: 'Active goals in progress', val: activeGoals, desc: 'Current roadmap sprints', color: 'text-rose-400' },
          { label: 'Goal milestones streak', val: `${streakVal} Days`, desc: 'Continuous completion index', color: 'text-emerald-400' }
        ].map((stat, idx) => (
          <Card key={idx} className="entrance-goals-anim p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col justify-between hover:scale-102 transition-transform duration-300">
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">{stat.label}</span>
            <div className="mt-3">
              <span className={`text-2xl font-bold font-mono ${stat.color} block`}>{stat.val}</span>
              <span className="text-[9px] text-neutral-500 font-mono mt-1.5 block">{stat.desc}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Split layout: Goals Grid + achievements list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Goals Grid (8 columns equivalent) */}
        <div className="entrance-goals-anim col-span-1 lg:col-span-8 flex flex-col gap-4">
          <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-stroke pb-3 mb-2">
              <Target className="w-4.5 h-4.5 text-rose-400 animate-pulse" />
              <h3 className="text-sm font-heading font-semibold text-neutral-100">Active Goals Roadmap</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {goalsData.map((goal) => {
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

                    {/* Progress Circle Ring */}
                    <div className="relative w-12 h-12 flex items-center justify-center self-center my-2">
                      <svg className="absolute w-full h-full -rotate-90">
                        <circle cx="24" cy="24" r="18" className="stroke-neutral-800 fill-none" strokeWidth="2.5" />
                        <circle
                          cx="24" cy="24" r="18"
                          className="stroke-rose-400 fill-none transition-all duration-1000 ease-out"
                          strokeWidth="2.5"
                          strokeDasharray={2*Math.PI*18}
                          strokeDashoffset={2*Math.PI*18*(1-goal.progress/100)}
                        />
                      </svg>
                      <span className="text-[9px] font-mono font-bold text-neutral-200">{goal.progress}%</span>
                    </div>

                    {/* Expands milestone list on hover */}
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

        {/* Right Side: Achievements Badges (4 columns equivalent) */}
        <div className="entrance-goals-anim col-span-1 lg:col-span-4 flex flex-col gap-6">
          <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-stroke pb-3">
              <Trophy className="w-4.5 h-4.5 text-sky-400" />
              <h3 className="text-xs font-heading font-semibold text-neutral-100">Achievements Log</h3>
            </div>

            <div className="space-y-4">
              {achievements.map((ach, idx) => (
                <div key={idx} className="flex gap-3 p-2.5 rounded-xl border border-stroke/60 bg-[#09090b]/40 hover:border-[#89AACC]/20 transition-all duration-300">
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-stroke flex items-center justify-center shrink-0 text-sky-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-neutral-200">{ach.title}</h4>
                    <p className="text-[10px] text-neutral-500 mt-0.5 leading-relaxed">{ach.desc}</p>
                    <span className="text-[8px] text-neutral-600 font-mono mt-1 block">{ach.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
};
export default GoalsWorkspace;
