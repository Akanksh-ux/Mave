import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ArrowRight, Flame, Clock, Calendar, Target, Activity } from 'lucide-react';
import { NavLink } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export const DashboardShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    // Pin the main headline center content layer (z-10)
    const pinTrigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      pin: content,
      pinSpacing: false,
    });

    // Stagger fade-in and scrub-driven parallax for dashboard modules
    const cards = gsap.utils.toArray('.showcase-card');
    
    // 1. Entrance Animations when scrolled into view
    gsap.fromTo(cards,
      { opacity: 0, y: 120, rotation: 6 },
      {
        opacity: 1,
        y: 0,
        rotation: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        }
      }
    );

    // 2. Parallax vertical speed offset scrubbing
    cards.forEach((card: any, idx: number) => {
      // Alternate speeds: foreground cards scroll slower (e.g. speed=60), background cards faster (e.g. speed=150)
      const speedOffset = (idx % 2 === 0) ? -80 : -180;
      
      gsap.to(card, {
        y: speedOffset,
        scrollTrigger: {
          trigger: card,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        }
      });
    });

    return () => {
      pinTrigger.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative min-h-[300vh] bg-bg w-full border-t border-neutral-900/60 select-none"
    >
      {/* Layer 1: Pinned Center (z-10) */}
      <div
        ref={contentRef}
        className="h-screen w-full flex flex-col items-center justify-center text-center p-6 sticky top-0 z-10 pointer-events-none"
      >
        <div className="max-w-xl flex flex-col items-center pointer-events-auto">
          {/* Eyebrow */}
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em] font-sans font-semibold">
              Executive Dashboard
            </span>
          </div>
          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-heading text-neutral-100 tracking-tight leading-none mb-4">
            Your productivity <span className="font-display italic">command center</span>
          </h2>
          {/* Subtext */}
          <p className="text-xs md:text-sm text-muted leading-relaxed font-sans max-w-md mb-8">
            Monitor your schedule, goals, focus sessions and productivity from one beautiful workspace.
          </p>

          {/* Button */}
          <NavLink to="/dashboard">
            <button className="inline-flex items-center justify-center rounded-full p-[1.5px] bg-neutral-800 hover:bg-gradient-to-r hover:from-[#89AACC] hover:to-[#4E85BF] transition-all duration-300 group cursor-pointer shadow-xl">
              <div className="w-full h-full rounded-full bg-surface px-6 py-2.5 text-text-primary text-xs flex items-center gap-2 font-sans font-semibold">
                <span>View Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
              </div>
            </button>
          </NavLink>
        </div>
      </div>

      {/* Layer 2: Dashboard Parallax modules (z-20) */}
      <div className="absolute inset-0 z-20 w-full pointer-events-none pt-40 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-y-40 md:gap-x-24 items-start w-full">
          
          {/* Module 1: Today's Priorities */}
          <div className="showcase-card w-full max-w-sm pointer-events-auto cursor-pointer justify-self-start">
            <Card className="rounded-[28px] p-6 bg-surface/50 backdrop-blur-md border border-stroke/60 hover:scale-102 hover:border-[#89AACC]/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3.5 mb-4">
                <Flame className="w-4.5 h-4.5 text-rose-400" />
                <span className="text-xs font-heading font-semibold text-neutral-100">Priorities Core</span>
              </div>
              <div className="space-y-2">
                {['Refactor static routing', 'DSA roadmap', 'Investor deck'].map((title, idx) => (
                  <div key={title} className="flex justify-between items-center p-3 rounded-lg bg-[#09090b]/50 border border-stroke/40">
                    <span className="text-xs text-neutral-300">{title}</span>
                    <Badge variant={idx === 0 ? 'danger' : 'accent'}>
                      {idx === 0 ? 'NOW' : 'NEXT'}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Module 2: Calendar Schedule */}
          <div className="showcase-card w-full max-w-sm pointer-events-auto cursor-pointer justify-self-end mt-16 md:mt-0">
            <Card className="rounded-[28px] p-6 bg-surface/50 backdrop-blur-md border border-stroke/60 hover:scale-102 hover:border-[#89AACC]/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3.5 mb-4">
                <Calendar className="w-4.5 h-4.5 text-sky-400" />
                <span className="text-xs font-heading font-semibold text-neutral-100">Timeline Scheduler</span>
              </div>
              <div className="space-y-2 font-mono text-[10px] text-neutral-400">
                <div className="p-3 rounded-lg bg-sky-950/20 border border-sky-900/35 text-sky-300 flex justify-between">
                  <span>Executive AI Briefing</span>
                  <span>08:30 AM</span>
                </div>
                <div className="p-3 rounded-lg bg-rose-950/20 border border-rose-900/35 text-rose-300 flex justify-between">
                  <span>Deep Focus: Architecture redrafts</span>
                  <span>10:00 AM</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Module 3: Goal Progress */}
          <div className="showcase-card w-full max-w-sm pointer-events-auto cursor-pointer justify-self-start mt-12 md:mt-0">
            <Card className="rounded-[28px] p-6 bg-surface/50 backdrop-blur-md border border-stroke/60 hover:scale-102 hover:border-[#89AACC]/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3.5 mb-4">
                <Target className="w-4.5 h-4.5 text-rose-400 animate-pulse" />
                <span className="text-xs font-heading font-semibold text-neutral-100">Milestone Progress</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-neutral-200">System Design Pitch</h4>
                  <span className="text-[10px] text-neutral-500 font-mono mt-1 block">78% Milestones Complete</span>
                </div>
                <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                  <svg className="absolute w-full h-full -rotate-90">
                    <circle cx="28" cy="28" r="22" className="stroke-neutral-800 fill-none" strokeWidth="3" />
                    <circle cx="28" cy="28" r="22" className="stroke-rose-400 fill-none" strokeWidth="3" strokeDasharray={2*Math.PI*22} strokeDashoffset={2*Math.PI*22*(1-78/100)} />
                  </svg>
                  <span className="text-[10px] font-mono font-bold text-rose-300">78%</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Module 4: Focus Timer */}
          <div className="showcase-card w-full max-w-sm pointer-events-auto cursor-pointer justify-self-end mt-16 md:mt-0">
            <Card className="rounded-[28px] p-6 bg-surface/50 backdrop-blur-md border border-stroke/60 hover:scale-102 hover:border-[#89AACC]/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3.5 mb-4">
                <Clock className="w-4.5 h-4.5 text-rose-400" />
                <span className="text-xs font-heading font-semibold text-neutral-100">Focus Session Shield</span>
              </div>
              <div className="text-3xl font-mono font-bold text-neutral-105 tracking-tight my-2">
                01:24:18
              </div>
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest block mt-2 font-mono">Shielding notifications active</span>
            </Card>
          </div>

          {/* Module 5: GitHub Heatmap */}
          <div className="showcase-card w-full max-w-sm pointer-events-auto cursor-pointer justify-self-start mt-12 md:mt-0">
            <Card className="rounded-[28px] p-6 bg-surface/50 backdrop-blur-md border border-stroke/60 hover:scale-102 hover:border-[#89AACC]/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between border-b border-white/5 pb-3.5 mb-4">
                <span className="text-xs font-heading font-semibold text-neutral-100">Productivity Index</span>
                <Badge variant="accent">Heatmap</Badge>
              </div>
              <div className="grid grid-cols-12 gap-1 my-2">
                {Array.from({ length: 36 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded bg-sky-400/20 hover:bg-sky-400 transition-colors"
                    style={{ opacity: (idx % 4 === 0) ? 0.8 : (idx % 3 === 0) ? 0.5 : 0.15 }}
                  />
                ))}
              </div>
            </Card>
          </div>

          {/* Module 6: Analytics Dashboard */}
          <div className="showcase-card w-full max-w-sm pointer-events-auto cursor-pointer justify-self-end mt-16 md:mt-0">
            <Card className="rounded-[28px] p-6 bg-surface/50 backdrop-blur-md border border-stroke/60 hover:scale-102 hover:border-[#89AACC]/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center gap-2 border-b border-white/5 pb-3.5 mb-4">
                <Activity className="w-4.5 h-4.5 text-sky-400" />
                <span className="text-xs font-heading font-semibold text-neutral-100">Analytics Score</span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Active Score</span>
                  <div className="text-2xl font-bold font-mono text-neutral-100 mt-1">91%</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Growth rate</span>
                  <div className="text-xs font-bold text-emerald-400 mt-1">+18%</div>
                </div>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
};
