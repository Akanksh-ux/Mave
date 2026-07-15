import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Sparkles, Clock, Play, Pause, RotateCcw } from 'lucide-react';
import { Card } from '../ui/Card';

export const FocusBlockPomodoro: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Timer States
  const [timerMode, setTimerMode] = useState<'focus' | 'short' | 'long'>('focus');
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes default
  const [isActive, setIsActive] = useState(false);

  // Stats
  const [sessionsComp, setSessionsComp] = useState(0);
  const [focusHrs, setFocusHrs] = useState(0);
  const [interruptionCount, setInterruptionCount] = useState(0);

  // AI suggestions typewriter
  const [aiSuggestionsText, setAiSuggestionsText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  const getModeDuration = (mode: 'focus' | 'short' | 'long') => {
    switch (mode) {
      case 'focus': return 25 * 60;
      case 'short': return 5 * 60;
      case 'long': return 15 * 60;
    }
  };

  // GSAP Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      gsap.fromTo(
        '.entrance-focus-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );

      // Counters
      const counts = { sessions: 0, hours: 0, interruptions: 0 };
      gsap.to(counts, {
        sessions: 8,
        hours: 24,
        interruptions: 3,
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: () => {
          setSessionsComp(Math.floor(counts.sessions));
          setFocusHrs(Math.floor(counts.hours));
          setInterruptionCount(Math.floor(counts.interruptions));
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Timer loop logic
  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Increment completed sessions if focus mode finishes
      if (timerMode === 'focus') {
        setSessionsComp((prev) => prev + 1);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, timerMode]);

  // AI focus suggestions typewriter
  useEffect(() => {
    const fullText = "Avoid checking Slack for 15 mins.\nBiometrics indicate optimal HRV recovery bounds.\nMaintain current posture spacing limits.";
    let charIdx = 0;
    setIsTypingComplete(false);

    const timer = setInterval(() => {
      setAiSuggestionsText(fullText.substring(0, charIdx));
      charIdx++;
      if (charIdx > fullText.length) {
        clearInterval(timer);
        setIsTypingComplete(true);
      }
    }, 25);

    return () => clearInterval(timer);
  }, []);

  const handleModeChange = (mode: 'focus' | 'short' | 'long') => {
    setTimerMode(mode);
    setTimeLeft(getModeDuration(mode));
    setIsActive(false);
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setTimeLeft(getModeDuration(timerMode));
    setIsActive(false);
  };

  // Timer formatted strings
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const totalDuration = getModeDuration(timerMode);
  const progressRatio = timeLeft / totalDuration;

  return (
    <div ref={containerRef} className="grow flex flex-col gap-6 select-none font-sans text-xs relative pb-20">
      
      {/* Header section */}
      <div className="entrance-focus-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Focus Block
          </h1>
          <p className="text-xs text-neutral-400 mt-2">
            Minimize distractions, execute deep focus sessions, and audit daily productivity scores.
          </p>
        </div>
      </div>

      {/* Focus metrics stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: 'Pomodoro focus sessions', val: `${sessionsComp} / 10`, desc: '80% of daily target', color: 'text-sky-400' },
          { label: 'Total focus hours', val: `${focusHrs} Hours`, desc: 'Weekly deep focus blocks', color: 'text-rose-400' },
          { label: 'Interruption count logs', val: interruptionCount, desc: 'Target: less than 5', color: 'text-amber-450' }
        ].map((stat, idx) => (
          <Card key={idx} className="entrance-focus-anim p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col justify-between hover:scale-102 transition-transform duration-300">
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">{stat.label}</span>
            <div className="mt-3">
              <span className={`text-2xl font-bold font-mono ${stat.color} block`}>{stat.val}</span>
              <span className="text-[9px] text-neutral-500 font-mono mt-1.5 block">{stat.desc}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Split layout: Pomodoro clock + AI Advice widget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Pomodoro Clock (8 columns equivalent) */}
        <div className="entrance-focus-anim col-span-1 lg:col-span-8 flex">
          <Card className="p-8 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md w-full flex flex-col justify-between items-center text-center gap-6 group hover:border-[#89AACC]/20 transition-all duration-500">
            
            {/* Timer mode switcher */}
            <div className="flex gap-1.5 bg-neutral-900 border border-stroke p-1 rounded-xl">
              {(['focus', 'short', 'long'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => handleModeChange(mode)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer uppercase tracking-wider ${
                    timerMode === mode ? 'bg-stroke text-white' : 'text-neutral-500 hover:text-white'
                  }`}
                >
                  {mode === 'focus' ? 'Focus Block' : mode === 'short' ? 'Short Break' : 'Long Break'}
                </button>
              ))}
            </div>

            {/* Circular progress clock timer */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="absolute w-full h-full -rotate-90">
                <circle cx="96" cy="96" r="84" className="stroke-neutral-900 fill-none" strokeWidth="4" />
                <circle
                  cx="96" cy="96" r="84"
                  className="stroke-rose-400 fill-none transition-all duration-300"
                  strokeWidth="4"
                  strokeDasharray={2*Math.PI*84}
                  strokeDashoffset={2*Math.PI*84*(1-progressRatio)}
                />
              </svg>
              <div className="leading-none select-text">
                <span className="text-4xl font-bold font-mono text-neutral-100">{formatTime(timeLeft)}</span>
                <span className="block text-[8px] font-mono text-neutral-500 uppercase tracking-widest mt-1.5">Focus active</span>
              </div>
            </div>

            {/* Play Pause Skip Controls */}
            <div className="flex gap-3 shrink-0">
              <button
                onClick={toggleTimer}
                className="w-11 h-11 rounded-full bg-white text-black hover:bg-neutral-200 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                {isActive ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>
              <button
                onClick={resetTimer}
                className="w-11 h-11 rounded-full bg-neutral-900 border border-stroke text-neutral-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

          </Card>
        </div>

        {/* Right Side: AI Advice widget (4 columns equivalent) */}
        <div className="entrance-focus-anim col-span-1 lg:col-span-4 flex">
          <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md w-full flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500 justify-between">
            <div className="flex items-center gap-2 border-b border-stroke pb-3">
              <Sparkles className="w-4.5 h-4.5 text-sky-400" />
              <h3 className="text-xs font-heading font-semibold text-neutral-100 font-mono uppercase tracking-wider">AI Focus Insights</h3>
            </div>

            <div className="text-[11px] leading-relaxed text-neutral-300 font-mono whitespace-pre-line bg-neutral-950/20 border border-stroke/40 rounded-xl p-3.5 min-h-[140px] relative">
              {aiSuggestionsText}
              {!isTypingComplete && (
                <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-0.5 animate-pulse" />
              )}
            </div>

            <div className="flex items-center gap-2 text-[10px] text-neutral-500 pt-3 border-t border-white/5 font-mono">
              <Clock className="w-4 h-4" />
              <span>Recommended interval limits</span>
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
};
export default FocusBlockPomodoro;
