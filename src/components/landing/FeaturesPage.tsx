import React, { useEffect, useRef } from 'react';
import { Calendar, Target, Flame, Sparkles, ShieldCheck, Heart, Landmark } from 'lucide-react';
import { Card } from '../ui/Card';
import { gsap } from 'gsap';

export const FeaturesPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-card-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const items = [
    {
      title: 'Autonomous Scheduling',
      desc: 'Maven schedules blocks based on focus levels and resolves conflicts automatically.',
      icon: Calendar,
      tag: 'Motion Engine',
    },
    {
      title: 'Prioritization & Deep Work',
      desc: 'Keep focus prioritized with Now, Next, and Backlog stacks, and run distraction shields.',
      icon: Flame,
      tag: 'Focus Guard',
    },
    {
      title: 'Biometrics Synchronization',
      desc: 'Connect Oura or Apple Health to track heart rate variability, sleep cycles, and caloric load.',
      icon: Heart,
      tag: 'Apple Health',
    },
    {
      title: 'Executive Financial Ledger',
      desc: 'Monitor net burn rates, investments growth, and recurring subscriptions from a clean interface.',
      icon: Landmark,
      tag: 'Finances Vault',
    },
    {
      title: 'Notion Knowledge Sync',
      desc: 'Build documents and notes containing auto-generated summaries, strategic tags, and edits.',
      icon: Target,
      tag: 'Notion Sync',
    },
    {
      title: 'Raycast Terminal Console',
      desc: 'Use Cmd+K to launch command overlays and type queries directly to the executive assistant.',
      icon: Sparkles,
      tag: 'Console Mode',
    },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-bg text-text-primary pt-28 pb-20 px-6 sm:px-8 lg:px-12 flex flex-col items-center select-none"
    >
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="text-xs text-muted uppercase tracking-[0.3em] mb-4 font-semibold">
            WORKSPACE HIGHLIGHTS
          </div>
          <h1 className="text-4xl md:text-6xl font-display italic text-text-primary tracking-tight leading-tight">
            Designed for the modern executive.
          </h1>
          <p className="text-sm md:text-base text-muted mt-4 font-sans leading-relaxed">
            Maven operates invisibly to eliminate coordination overhead and prioritize deep work.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Card
                key={idx}
                className="feature-card-anim border border-stroke bg-surface/50 backdrop-blur-md p-6 flex flex-col justify-between h-72 cursor-glow-card relative group hover:border-[#89AACC]/20 hover:bg-[#111827]/40"
              >
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-xl bg-neutral-900 border border-stroke text-sky-400 group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[9px] font-mono uppercase bg-neutral-900 border border-stroke px-2.5 py-1 rounded text-neutral-400 font-semibold tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-heading font-semibold text-neutral-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 rounded-[24px] border border-stroke bg-surface/30 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-sky-950/20 border border-sky-900/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-sky-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-heading font-semibold text-neutral-100">
                Security & Shield Shield Enabled
              </h2>
              <p className="text-xs text-muted mt-1 leading-relaxed max-w-md">
                Maven encrypts biometrics and financial integrations end-to-end. We do not sell or index your private workflow logs.
              </p>
            </div>
          </div>
          <button className="px-5 py-2.5 rounded-full bg-text-primary text-bg font-sans font-semibold text-xs hover:bg-bg hover:text-text-primary border border-transparent hover:border-stroke transition-all transform hover:scale-105 active:scale-95 cursor-pointer">
            Read Security Whitepaper
          </button>
        </div>
      </div>
    </div>
  );
};
