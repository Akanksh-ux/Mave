import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Flame, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';

export const AiExecutive: React.FC = () => {
  const [typedResponse, setTypedResponse] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [weeklyScore, setWeeklyScore] = useState(0);

  // Mouse coords for parallax
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMouseCoords({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  // AI Typewriter Simulation
  useEffect(() => {
    const fullText = "You have an interview in two days.\n\nFinish the System Design roadmap before lunch.\nComplete two DSA problems this afternoon.\nPrepare behavioral questions after dinner.\n\nYou are currently ahead of your weekly productivity target by 18%.";
    let charIndex = 0;
    setIsTypingComplete(false);

    const typingInterval = setInterval(() => {
      setTypedResponse(fullText.substring(0, charIndex));
      charIndex += 1;
      if (charIndex > fullText.length) {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 25);

    return () => clearInterval(typingInterval);
  }, []);

  // Animate counter for Weekly Score
  useEffect(() => {
    const scoreInterval = setInterval(() => {
      setWeeklyScore((prev) => {
        if (prev >= 91) {
          clearInterval(scoreInterval);
          return 91;
        }
        return prev + 1;
      });
    }, 15);
    return () => clearInterval(scoreInterval);
  }, []);

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="bg-bg py-16 md:py-24 border-t border-neutral-900/60 select-none relative z-10"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
        >
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-sans font-semibold">
                Artificial Intelligence
              </span>
            </div>
            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-heading text-neutral-100 tracking-tight leading-none mb-3">
              Meet your AI <span className="font-display italic">Executive Manager</span>
            </h2>
            {/* Subtext */}
            <p className="text-xs md:text-sm text-muted leading-relaxed font-sans max-w-lg">
              Maven thinks ahead, manages priorities and proactively organizes your entire workflow.
            </p>
          </div>

          {/* Desktop Button */}
          <button className="hidden md:inline-flex items-center justify-center rounded-full p-[1.5px] bg-neutral-800 hover:bg-gradient-to-r hover:from-[#89AACC] hover:to-[#4E85BF] transition-all duration-300 group cursor-pointer">
            <div className="w-full h-full rounded-full bg-surface px-5 py-2 text-text-primary text-xs flex items-center gap-2 font-sans font-semibold">
              <span>Start Conversation</span>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
            </div>
          </button>
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Large AI Conversation glass card */}
          <div className="col-span-1 lg:col-span-7">
            <Card className="rounded-[32px] p-6 md:p-8 bg-surface/40 backdrop-blur-xl border border-stroke flex flex-col gap-6 shadow-2xl relative">
              <div className="absolute top-0 right-0 p-4 opacity-50">
                <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
              </div>

              {/* User Prompt */}
              <div>
                <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">
                  User prompt
                </span>
                <div className="text-sm font-sans font-medium text-neutral-200 bg-neutral-950/40 border border-stroke/60 rounded-xl p-3.5 max-w-max">
                  What should I work on today?
                </div>
              </div>

              {/* AI Response */}
              <div className="border-t border-white/5 pt-4">
                <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest block mb-2 flex items-center gap-1.5 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Maven Executive response
                </span>
                <div className="text-xs md:text-sm leading-relaxed text-neutral-300 font-mono whitespace-pre-line bg-neutral-950/20 border border-stroke/40 rounded-2xl p-4 min-h-[160px] relative overflow-hidden">
                  {typedResponse}
                  {!isTypingComplete && (
                    <span className="inline-block w-1.5 h-4 bg-sky-400 ml-0.5 animate-pulse" />
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Right Side: Floating Assistant Widgets */}
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-4 relative min-h-[360px] justify-center">
            
            {/* Widget 1: Today's Priorities */}
            <motion.div
              style={{
                x: mouseCoords.x * 20,
                y: mouseCoords.y * 20,
              }}
              className="w-[240px] rounded-2xl border border-white/5 bg-surface/60 backdrop-blur-md p-4 absolute top-0 left-4 shadow-xl z-20 group hover:border-[#89AACC]/20 transition-all duration-300"
            >
              <div className="text-[9px] font-semibold text-neutral-500 uppercase tracking-wider mb-2.5">
                Today's Priorities
              </div>
              <div className="space-y-1.5 text-xs text-neutral-300">
                <div className="flex items-center justify-between bg-neutral-950/40 p-2 rounded">
                  <span>System Design</span>
                  <span className="text-[9px] font-mono text-rose-300 bg-rose-950/20 border border-rose-900/30 px-1.5 py-0.2 rounded font-semibold uppercase tracking-wider">NOW</span>
                </div>
                <div className="flex items-center justify-between bg-neutral-950/40 p-2 rounded">
                  <span>DSA problems</span>
                  <span className="text-[9px] font-mono text-sky-300 bg-sky-950/20 border border-sky-900/30 px-1.5 py-0.2 rounded font-semibold uppercase tracking-wider">NEXT</span>
                </div>
                <div className="flex items-center justify-between bg-neutral-950/40 p-2 rounded">
                  <span>Resume Review</span>
                  <span className="text-[9px] font-mono text-neutral-500 bg-neutral-900/20 border border-stroke px-1.5 py-0.2 rounded font-semibold uppercase tracking-wider">NEXT</span>
                </div>
              </div>
            </motion.div>

            {/* Widget 2: Meeting Reminder */}
            <motion.div
              style={{
                x: mouseCoords.x * -15,
                y: mouseCoords.y * -15,
              }}
              className="w-[200px] rounded-2xl border border-white/5 bg-surface/60 backdrop-blur-md p-4 absolute top-12 right-2 shadow-xl z-10 group hover:border-[#89AACC]/20 transition-all duration-300"
            >
              <div className="flex items-center gap-1.5 text-[9px] font-semibold text-neutral-500 uppercase tracking-wider mb-2">
                <Calendar className="w-3.5 h-3.5 text-sky-400 font-bold" />
                <span>Next Meeting</span>
              </div>
              <div className="text-xs font-semibold text-neutral-100 mb-1">
                Mock Interview
              </div>
              <div className="text-[10px] font-mono text-sky-300">
                6:00 PM
              </div>
            </motion.div>

            {/* Widget 3: Focus Session Countdown */}
            <motion.div
              style={{
                x: mouseCoords.x * -25,
                y: mouseCoords.y * 25,
              }}
              className="w-[200px] rounded-2xl border border-white/5 bg-surface/60 backdrop-blur-md p-4 absolute bottom-6 left-0 shadow-xl z-15 group hover:border-[#89AACC]/20 transition-all duration-300 flex items-center gap-3"
            >
              <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
                <svg className="absolute w-full h-full -rotate-90">
                  <circle cx="20" cy="20" r="16" className="stroke-neutral-800 fill-none" strokeWidth="2" />
                  <circle cx="20" cy="20" r="16" className="stroke-rose-400 fill-none" strokeWidth="2" strokeDasharray={2*Math.PI*16} strokeDashoffset={2*Math.PI*16*(1-0.7)} />
                </svg>
                <Flame className="w-3.5 h-3.5 text-rose-400" />
              </div>
              <div>
                <span className="text-[8px] font-semibold text-neutral-500 uppercase tracking-wider block">Focus Session</span>
                <span className="text-[11px] font-mono text-neutral-200 font-bold">2h 15m Left</span>
              </div>
            </motion.div>

            {/* Widget 4: Weekly Score */}
            <motion.div
              style={{
                x: mouseCoords.x * 25,
                y: mouseCoords.y * -20,
              }}
              className="w-[180px] rounded-2xl border border-white/5 bg-surface/60 backdrop-blur-md p-4 absolute bottom-0 right-4 shadow-xl z-20 group hover:border-[#89AACC]/20 transition-all duration-300 flex flex-col justify-between"
            >
              <span className="text-[8px] font-semibold text-neutral-500 uppercase tracking-wider">Weekly Score</span>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-2xl font-bold font-mono text-sky-400">
                  {weeklyScore}%
                </span>
                <span className="text-[8px] text-neutral-500 uppercase font-semibold">Done</span>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};
