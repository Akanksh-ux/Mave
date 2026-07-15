import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import {
  Sparkles, Send, Mic, History, PlusCircle, Share2, Flame, Landmark, Activity, AlertCircle
} from 'lucide-react';
import { Card } from '../ui/Card';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  isStreaming?: boolean;
  hasPlanner?: boolean;
}

export const AiChatWorkspace: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [inputVal, setInputVal] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Good morning Jonathan. I've analyzed today's calendar and biometric load. You are highly recovered (HRV +12%). You have 3 meetings and 12 tasks remaining. I suggest launching a 2-hour Deep Work focus block before lunch.\n\nAsk me anything to coordinate your schedule.",
      timestamp: '08:00 AM'
    }
  ]);

  const suggestedPrompts = [
    'What should I work on today?',
    'Plan my week.',
    'Can I finish everything before Friday?',
    'Organize my interview preparation.',
    'Create tomorrow\'s schedule.',
    'Help me reduce burnout.',
    'Summarize today\'s progress.',
    'Generate a study plan for DSA.',
    'Prioritize my pending tasks.'
  ];

  // GSAP Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.entrance-chat-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsThinking(true);

    // Simulate AI thinking and reply stream
    setTimeout(() => {
      setIsThinking(false);
      const isPlanQuery = text.toLowerCase().includes('plan') || text.toLowerCase().includes('schedule') || text.toLowerCase().includes('today');

      const aiReply: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: isPlanQuery
          ? "Here is today's optimized plan. I have pushed your lowest priority sync forward to ensure a 2-hour deep focus interval."
          : "Based on your current milestones, completing the behavioral prep review and 3 Leetcode questions will put you ahead of schedule for Friday. I've logged this to your timeline.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        hasPlanner: isPlanQuery,
        isStreaming: true
      };

      setMessages((prev) => [...prev, aiReply]);

      // Turn off streaming flag after delay
      setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) => (m.id === aiReply.id ? { ...m, isStreaming: false } : m))
        );
      }, 1000);

    }, 2000);
  };

  return (
    <div ref={containerRef} className="grow flex flex-col lg:flex-row gap-6 relative select-none font-sans text-xs min-h-0 h-[calc(100vh-100px)]">
      
      {/* Central Chat Panel (8 columns layout equivalent) */}
      <div className="flex-1 flex flex-col justify-between bg-surface/30 border border-stroke rounded-[28px] backdrop-blur-md overflow-hidden p-5 min-h-0">
        
        {/* Chat Header */}
        <div className="entrance-chat-anim flex items-center justify-between border-b border-stroke pb-3 shrink-0">
          <div>
            <h1 className="text-base font-heading font-semibold text-neutral-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Maven AI</span>
            </h1>
            <p className="text-[10px] text-neutral-500 mt-0.5">Your personal executive manager.</p>
          </div>

          {/* Action Row */}
          <div className="flex items-center gap-1.5">
            <button className="p-2 rounded-lg bg-neutral-900 border border-stroke hover:border-neutral-700 text-neutral-400 hover:text-white transition-all cursor-pointer">
              <PlusCircle className="w-3.5 h-3.5" />
            </button>
            <button className="p-2 rounded-lg bg-neutral-900 border border-stroke hover:border-neutral-700 text-neutral-400 hover:text-white transition-all cursor-pointer">
              <History className="w-3.5 h-3.5" />
            </button>
            <button className="p-2 rounded-lg bg-neutral-900 border border-stroke hover:border-neutral-700 text-neutral-400 hover:text-white transition-all cursor-pointer">
              <Mic className="w-3.5 h-3.5" />
            </button>
            <button className="p-2 rounded-lg bg-neutral-900 border border-stroke hover:border-neutral-700 text-neutral-400 hover:text-white transition-all cursor-pointer">
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Message Feed Canvas */}
        <div className="grow overflow-y-auto no-scrollbar py-4 space-y-4 pr-1 min-h-0">
          
          {/* Welcome overlay if only initial greeting exists */}
          {messages.length === 1 && (
            <div className="entrance-chat-anim py-6 space-y-4">
              <div className="text-center max-w-sm mx-auto">
                <span className="text-[10px] text-neutral-500 font-semibold tracking-widest uppercase">SUGGESTED PROMPTS</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-w-3xl mx-auto">
                {suggestedPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSend(prompt)}
                    className="p-3 text-left rounded-xl bg-neutral-900 border border-stroke/70 hover:border-[#89AACC]/20 hover:bg-[#111827]/40 text-neutral-300 hover:text-white transition-all duration-300 hover:scale-[1.01] cursor-pointer block truncate"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Render Active Conversation */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-2xl ${msg.sender === 'user' ? 'ml-auto justify-end' : 'mr-auto'}`}
            >
              {msg.sender === 'ai' && (
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#89AACC] to-[#4E85BF] flex items-center justify-center shrink-0 border border-stroke shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-black" />
                </div>
              )}

              <div className="flex flex-col gap-1 max-w-[85%]">
                <div
                  className={`
                    p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line border select-text
                    ${msg.sender === 'user'
                      ? 'bg-neutral-900 border-stroke text-neutral-100 rounded-tr-none'
                      : 'bg-surface/60 backdrop-blur border-stroke/80 text-neutral-200 rounded-tl-none'
                    }
                  `}
                >
                  {msg.text}

                  {/* Render Inline Planner Card inside AI schedule reports */}
                  {msg.hasPlanner && (
                    <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                      <div className="text-[10px] font-semibold text-neutral-200 uppercase tracking-widest block">Today's Executive Plan</div>
                      
                      <div className="relative pl-6 space-y-3 mt-2 font-mono text-[10px]">
                        {/* Timeline connector */}
                        <div className="absolute left-[7px] top-1.5 bottom-1.5 w-px bg-stroke" />

                        {/* Event 1 */}
                        <div className="relative">
                          <span className="absolute left-[-22px] top-1 w-2 h-2 rounded-full bg-emerald-400" />
                          <div className="flex justify-between text-neutral-400">
                            <span>09:00 AM • Deep Work focus session</span>
                            <span className="text-emerald-400 font-bold">Checked</span>
                          </div>
                        </div>

                        {/* Event 2 */}
                        <div className="relative">
                          <span className="absolute left-[-22px] top-1 w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                          <div className="flex justify-between text-neutral-200 font-semibold">
                            <span>11:00 AM • Product Sync meeting</span>
                            <span className="text-sky-300">Active</span>
                          </div>
                        </div>

                        {/* Event 3 */}
                        <div className="relative opacity-60">
                          <span className="absolute left-[-22px] top-1 w-2 h-2 rounded-full bg-neutral-600" />
                          <div className="flex justify-between text-neutral-400">
                            <span>02:00 PM • Interview prep review</span>
                            <span>Scheduled</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
                <span className={`text-[8px] text-neutral-500 font-mono ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* AI Thinking State */}
          {isThinking && (
            <div className="flex gap-3 mr-auto items-center">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#89AACC] to-[#4E85BF] flex items-center justify-center shrink-0 border border-stroke shadow-lg animate-pulse">
                <Sparkles className="w-3.5 h-3.5 text-black" />
              </div>
              <div className="p-3 rounded-2xl rounded-tl-none bg-surface/50 border border-stroke/70 text-xs text-sky-400 font-mono flex items-center gap-2">
                <span>Maven is planning</span>
                <span className="flex gap-0.5">
                  <span className="w-1 h-1 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                  <span className="w-1 h-1 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-1 h-1 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Chat Input controls */}
        <div className="shrink-0 pt-3 border-t border-stroke/50 flex gap-2">
          <input
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(inputVal)}
            placeholder="Ask Maven anything about your work, schedule, priorities..."
            className="grow h-10 px-4 rounded-xl bg-neutral-900 border border-stroke text-xs text-text-primary placeholder-neutral-500 focus:outline-none focus:border-sky-500/50"
          />
          <button
            onClick={() => handleSend(inputVal)}
            className="w-10 h-10 rounded-xl bg-white text-black hover:bg-neutral-200 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Right Context Panel (collapses on tablet/mobile) */}
      <div className="hidden lg:flex w-72 flex-col gap-6 shrink-0 overflow-y-auto no-scrollbar">
        
        {/* Productivity KPIs dial widget */}
        <Card className="entrance-chat-anim p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md space-y-4">
          <div className="flex justify-between items-center border-b border-stroke pb-2">
            <span className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider">Today's Executive Context</span>
            <Activity className="w-4 h-4 text-sky-400" />
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-2.5 rounded-xl bg-neutral-950/20 border border-stroke">
              <span className="text-[8px] text-neutral-500 uppercase tracking-widest block">Productivity</span>
              <span className="text-base font-bold font-mono text-neutral-200 mt-1 block">91%</span>
            </div>
            <div className="p-2.5 rounded-xl bg-neutral-950/20 border border-stroke">
              <span className="text-[8px] text-neutral-500 uppercase tracking-widest block">Focus Block</span>
              <span className="text-base font-bold font-mono text-rose-450 mt-1 block">42 Mins</span>
            </div>
            <div className="p-2.5 rounded-xl bg-neutral-950/20 border border-stroke">
              <span className="text-[8px] text-neutral-500 uppercase tracking-widest block">Today Meetings</span>
              <span className="text-base font-bold font-mono text-neutral-200 mt-1 block">3</span>
            </div>
            <div className="p-2.5 rounded-xl bg-neutral-950/20 border border-stroke">
              <span className="text-[8px] text-neutral-500 uppercase tracking-widest block">Goal completion</span>
              <span className="text-base font-bold font-mono text-sky-300 mt-1 block">78%</span>
            </div>
          </div>
        </Card>

        {/* Smart Context Cards */}
        <div className="entrance-chat-anim flex flex-col gap-4">
          
          {/* Card 1: Deadline */}
          <Card className="p-4 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex items-center justify-between group hover:border-[#89AACC]/20 transition-all">
            <div>
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-mono font-semibold">Upcoming Deadline</span>
              <h4 className="text-xs font-semibold text-neutral-200 mt-1">System Design module</h4>
              <p className="text-[9px] text-rose-400 mt-0.5 font-mono">Tomorrow • 10:00 AM</p>
            </div>
            <AlertCircle className="w-5 h-5 text-rose-400" />
          </Card>

          {/* Card 2: Habit Streak */}
          <Card className="p-4 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex items-center justify-between group hover:border-[#89AACC]/20 transition-all">
            <div>
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-mono font-semibold">Habit Streak</span>
              <h4 className="text-xs font-semibold text-neutral-200 mt-1">Leetcode Practice</h4>
              <p className="text-[9px] text-emerald-400 mt-0.5 font-mono">14 Days Streak active</p>
            </div>
            <Flame className="w-5 h-5 text-rose-450 animate-pulse" />
          </Card>

          {/* Card 3: Finance */}
          <Card className="p-4 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex items-center justify-between group hover:border-[#89AACC]/20 transition-all">
            <div>
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-mono font-semibold">Monthly Budget</span>
              <h4 className="text-xs font-semibold text-neutral-200 mt-1">Remaining: ₹14,250</h4>
              <p className="text-[9px] text-neutral-400 mt-0.5 font-mono">Burn rate optimal</p>
            </div>
            <Landmark className="w-5 h-5 text-neutral-500" />
          </Card>

        </div>

      </div>

    </div>
  );
};
export default AiChatWorkspace;
