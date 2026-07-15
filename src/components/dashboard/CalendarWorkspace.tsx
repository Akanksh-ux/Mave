import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

import {
  Calendar, Clock, Sparkles, Video, HelpCircle
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface CalendarEvent {
  id: string;
  timeStart: string;
  timeEnd: string;
  hourVal: number;
  durationHrs: number;
  title: string;
  type: 'focus' | 'meeting' | 'break';
  priority: 'High' | 'Medium' | 'Low';
  attendees?: string[];
  pulse?: boolean;
}

export const CalendarWorkspace: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<'Month' | 'Week' | 'Day' | 'Agenda'>('Week');

  // Stats counters
  const [busyHours, setBusyHours] = useState(0);
  const [focusHours, setFocusHours] = useState(0);
  const [freeHours, setFreeHours] = useState(0);

  // Time optimization suggestions typewriter
  const [optimizationText, setOptimizationText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Focus day for monthly view
  const [selectedMonthDay, setSelectedMonthDay] = useState(16); // Pulses 16 default

  // Calendar Event Database
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'c1', timeStart: '09:00 AM', timeEnd: '11:00 AM', hourVal: 9, durationHrs: 2, title: 'Deep Work focus block', type: 'focus', priority: 'High' },
    { id: 'c2', timeStart: '11:30 AM', timeEnd: '12:30 PM', hourVal: 11.5, durationHrs: 1, title: 'Vercel Deployment Sync', type: 'meeting', priority: 'High', attendees: ['Sarah', 'Developer Core'], pulse: true }, // Pulses within 15 mins
    { id: 'c3', timeStart: '02:00 PM', timeEnd: '03:30 PM', hourVal: 14, durationHrs: 1.5, title: 'DSA graphs prep session', type: 'focus', priority: 'Medium' },
    { id: 'c4', timeStart: '04:30 PM', timeEnd: '05:30 PM', hourVal: 16.5, durationHrs: 1, title: 'Cardio Sprint interval run', type: 'break', priority: 'Low' }
  ]);

  // Dynamic countdown timer for pulsing meeting (Vercel deployment sync)
  const [countdown, setCountdown] = useState('12m 45s');

  const hoursList = Array.from({ length: 18 }, (_, idx) => 6 + idx); // 6 AM to 11 PM

  // GSAP Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      gsap.fromTo(
        '.entrance-cal-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );

      // Stats counts
      const counts = { busy: 0, focus: 0, free: 0 };
      gsap.to(counts, {
        busy: 18,
        focus: 24,
        free: 12,
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: () => {
          setBusyHours(Math.floor(counts.busy));
          setFocusHours(Math.floor(counts.focus));
          setFreeHours(Math.floor(counts.free));
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Time optimization typewriter suggestions
  useEffect(() => {
    const fullText = "Move DSA Practice to 9 AM.\nLunch at 1 PM.\nDeep Work from 2 PM.\nMeeting after 5 PM.\n\nYou'll finish your day by 7:10 PM.";
    let charIdx = 0;
    setIsTypingComplete(false);

    const timer = setInterval(() => {
      setOptimizationText(fullText.substring(0, charIdx));
      charIdx++;
      if (charIdx > fullText.length) {
        clearInterval(timer);
        setIsTypingComplete(true);
      }
    }, 25);

    return () => clearInterval(timer);
  }, []);

  // Mock countdown timer update loop
  useEffect(() => {
    let secs = 765; // 12 mins 45 secs
    const timer = setInterval(() => {
      secs--;
      const min = Math.floor(secs / 60);
      const sec = secs % 60;
      setCountdown(`${min}m ${sec}s`);
      if (secs <= 0) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (hour: number, e: React.DragEvent) => {
    e.preventDefault();
    const eventId = e.dataTransfer.getData('text/plain');
    if (!eventId) return;

    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId
          ? {
              ...ev,
              hourVal: hour,
              timeStart: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`,
              timeEnd: `${hour + ev.durationHrs > 12 ? hour + ev.durationHrs - 12 : hour + ev.durationHrs}:00 ${hour + ev.durationHrs >= 12 ? 'PM' : 'AM'}`
            }
          : ev
      )
    );
  };

  const handleGenerateSchedule = () => {
    setEvents([
      { id: 'c1', timeStart: '09:00 AM', timeEnd: '11:00 AM', hourVal: 9, durationHrs: 2, title: 'Deep Work focus block', type: 'focus', priority: 'High' },
      { id: 'c2', timeStart: '11:30 AM', timeEnd: '12:30 PM', hourVal: 11.5, durationHrs: 1, title: 'Vercel Deployment Sync', type: 'meeting', priority: 'High', attendees: ['Sarah', 'Developer Core'], pulse: true },
      { id: 'c3', timeStart: '02:00 PM', timeEnd: '03:30 PM', hourVal: 14, durationHrs: 1.5, title: 'DSA graphs prep session', type: 'focus', priority: 'Medium' },
      { id: 'c4', timeStart: '04:30 PM', timeEnd: '05:30 PM', hourVal: 16.5, durationHrs: 1, title: 'Cardio Sprint interval run', type: 'break', priority: 'Low' }
    ]);
  };

  return (
    <div ref={containerRef} className="grow flex flex-col gap-6 select-none font-sans text-xs relative pb-20">
      
      {/* Header section */}
      <div className="entrance-cal-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Schedule Calendar
          </h1>
          <p className="text-xs text-neutral-400 mt-2">
            AI-driven schedule blocker optimizing meetings, deep focus buffers, and biometric recovery intervals.
          </p>
        </div>

        <div className="flex gap-2">
          {events.length > 0 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setEvents([])}
              className="rounded-full border border-stroke text-neutral-400 hover:text-white cursor-pointer"
            >
              Clear Calendar
            </Button>
          )}
          <Button
            variant="accent"
            size="sm"
            onClick={handleGenerateSchedule}
            className="rounded-full cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Schedule</span>
          </Button>
        </div>
      </div>

      {/* Analytics KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          { label: 'Busy time hours', val: `${busyHours} Hours`, desc: '38% weekly usage', color: 'text-sky-400' },
          { label: 'Focus session limit', val: `${focusHours} Hours`, desc: 'Weekly deep focus blocks', color: 'text-rose-400' },
          { label: 'Free blocks available', val: `${freeHours} Hours`, desc: 'Hydration & rest buffers', color: 'text-emerald-400' }
        ].map((stat, idx) => (
          <Card key={idx} className="entrance-cal-anim p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col justify-between hover:scale-102 transition-transform duration-300">
            <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider block">{stat.label}</span>
            <div className="mt-3">
              <span className={`text-2xl font-bold font-mono ${stat.color} block`}>{stat.val}</span>
              <span className="text-[9px] text-neutral-500 font-mono mt-1.5 block">{stat.desc}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* View Switcher segment */}
      <div className="entrance-cal-anim flex justify-between items-center border-b border-stroke pb-4 mt-2">
        
        {/* Switcher selector */}
        <div className="flex gap-1.5 bg-neutral-900 border border-stroke p-1 rounded-xl">
          {(['Month', 'Week', 'Day', 'Agenda'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setActiveView(view)}
              className={`px-3.5 py-1.5 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
                activeView === view ? 'bg-stroke text-white' : 'text-neutral-500 hover:text-white'
              }`}
            >
              {view} View
            </button>
          ))}
        </div>

        <span className="text-[10px] text-neutral-500 font-mono font-semibold">July 12 - July 18</span>
      </div>

      {/* Main split grid */}
      {events.length === 0 ? (
        <Card className="entrance-cal-anim p-12 text-center flex flex-col items-center justify-center gap-4 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md">
          <div className="w-16 h-16 rounded-full bg-neutral-900 border border-stroke flex items-center justify-center text-neutral-500">
            <Calendar className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-sm font-heading font-semibold text-neutral-100">Nothing scheduled this week</h3>
            <p className="text-[10px] text-neutral-500 mt-1 max-w-xs mx-auto leading-normal">
              Your weekly agenda is wide open. Ask Maven to map your schedule buffers.
            </p>
          </div>
          <button
            onClick={handleGenerateSchedule}
            className="px-5 py-2 accent-gradient text-black font-sans font-bold text-[11px] rounded-full hover:opacity-90 transition-all cursor-pointer"
          >
            Generate Schedule
          </button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Calendar View area (8 cols equivalent) */}
          <div className="entrance-cal-anim col-span-1 lg:col-span-8 flex flex-col gap-6">
            
            {activeView === 'Week' && (
              <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-stroke pb-3">
                  <h3 className="text-sm font-heading font-semibold text-neutral-100">Weekly Schedule</h3>
                  <span className="text-[9px] text-neutral-500 font-mono">July 16 (Wednesday) highlighted</span>
                </div>

                <div className="relative select-none border border-stroke/40 rounded-2xl bg-neutral-950/20 p-2.5">
                  
                  {/* Current Hour Indicator (Simulation: 11:15 AM) */}
                  <div className="absolute left-12 right-2 top-[220px] z-20 flex items-center gap-1.5 pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                    <div className="h-px grow bg-rose-500/80" />
                    <span className="text-[8px] font-mono text-rose-450 bg-rose-950/40 px-1 rounded">11:15 AM</span>
                  </div>

                  {/* Render hour segments */}
                  <div className="space-y-0.5">
                    {hoursList.map((hour) => {
                      const displayHour = hour > 12 ? hour - 12 : hour;
                      const ampm = hour >= 12 ? 'PM' : 'AM';
                      return (
                        <div
                          key={hour}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDrop(hour, e)}
                          className="h-10 flex items-center relative border-b border-white/3 font-mono text-[9px] text-neutral-500"
                        >
                          <span className="w-10 select-none text-right pr-2">{displayHour} {ampm}</span>
                          <div className="grow h-full" />
                        </div>
                      );
                    })}
                  </div>

                  {/* Render Event overlays */}
                  {events.map((ev) => {
                    const topOffset = (ev.hourVal - 6) * 40 + 8;
                    const heightVal = ev.durationHrs * 40;
                    return (
                      <div
                        key={ev.id}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', ev.id)}
                        className={`
                          absolute left-12 right-4 rounded-xl border p-2.5 flex flex-col justify-between cursor-grab active:cursor-grabbing hover:scale-[1.005] hover:shadow-xl transition-all select-none
                          ${ev.type === 'focus' ? 'bg-sky-950/30 border-sky-800/40 text-sky-200 border-l-[3px] border-l-sky-400' :
                            ev.type === 'meeting' ? 'bg-rose-950/25 border-rose-800/40 text-rose-200 border-l-[3px] border-l-rose-500' :
                            'bg-neutral-900/60 border-stroke text-neutral-400 border-l-[3px] border-l-neutral-600'}
                        `}
                        style={{
                          top: `${topOffset}px`,
                          height: `${heightVal}px`
                        }}
                      >
                        <div>
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] font-semibold truncate leading-tight block">{ev.title}</span>
                            <span className="text-[8px] font-mono opacity-80 uppercase bg-neutral-950/40 px-1 rounded shrink-0">{ev.priority}</span>
                          </div>
                          <span className="text-[8px] opacity-60 font-mono block mt-0.5">{ev.timeStart} - {ev.timeEnd}</span>
                        </div>
                      </div>
                    );
                  })}

                </div>
              </Card>
            )}

            {activeView === 'Month' && (
              <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-stroke pb-3 mb-2">
                  <h3 className="text-sm font-heading font-semibold text-neutral-100">Monthly Calendar</h3>
                  <span className="text-[9px] text-neutral-500 font-mono">July 2026</span>
                </div>

                <div className="grid grid-cols-7 gap-2.5 text-center font-mono text-[9px] text-neutral-500">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(day => (
                    <span key={day} className="font-semibold">{day}</span>
                  ))}

                  {Array.from({ length: 31 }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const isToday = dayNum === selectedMonthDay;
                    const hasEvents = dayNum === 15 || dayNum === 16 || dayNum === 20;

                    return (
                      <button
                        key={dayNum}
                        onClick={() => setSelectedMonthDay(dayNum)}
                        className={`
                          h-9 rounded-xl border flex flex-col justify-between p-1 transition-all cursor-pointer
                          ${isToday
                            ? 'border-sky-500 bg-sky-400/20 text-white font-bold scale-105'
                            : 'border-stroke hover:border-neutral-700 text-neutral-300 bg-neutral-950/10'
                          }
                        `}
                      >
                        <span className="block text-left">{dayNum}</span>
                        
                        {/* Event Dot */}
                        {hasEvents && (
                          <span className="block w-1.5 h-1.5 rounded-full bg-sky-400 self-center mb-0.5 animate-pulse" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </Card>
            )}

            {(activeView === 'Day' || activeView === 'Agenda') && (
              <Card className="p-8 text-center bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md">
                <div className="flex flex-col items-center justify-center gap-2">
                  <HelpCircle className="w-8 h-8 text-neutral-500" />
                  <h4 className="text-xs font-semibold text-neutral-200">Daily View active</h4>
                  <p className="text-[10px] text-neutral-500 max-w-xs mt-1 leading-normal">
                    You are viewing mock coordinates lists. Toggle the switcher back to Weekly View to drag blocks.
                  </p>
                </div>
              </Card>
            )}

          </div>

          {/* Right Column: Time Optimization & Upcoming Meeting details (4 cols equivalent) */}
          <div className="entrance-cal-anim col-span-1 lg:col-span-4 flex flex-col gap-6">
            
            {/* Smart Time Blocking floating widget */}
            <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1">
                <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              </div>
              
              <div className="flex items-center gap-2 border-b border-stroke pb-3">
                <Clock className="w-4.5 h-4.5 text-rose-450" />
                <h3 className="text-xs font-heading font-semibold text-neutral-100">Time Optimization</h3>
              </div>

              <div className="text-[11px] leading-relaxed text-neutral-300 font-mono whitespace-pre-line bg-neutral-950/20 border border-stroke/40 rounded-xl p-3 min-h-[120px] relative">
                {optimizationText}
                {!isTypingComplete && (
                  <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-0.5 animate-pulse" />
                )}
              </div>
            </Card>

            {/* Meeting Card with Countdown */}
            {events.find(e => e.type === 'meeting' && e.pulse) && (
              <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-3 group hover:border-[#89AACC]/20 transition-all duration-500 relative">
                <span className="absolute top-3.5 right-3.5 w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                
                <div>
                  <span className="text-[8px] font-mono text-rose-450 uppercase tracking-widest font-semibold">Active Meeting Sync</span>
                  <h4 className="text-xs font-semibold text-neutral-250 mt-1">Vercel Deployment Sync</h4>
                  <p className="text-[9px] text-neutral-400 mt-0.5 font-mono">Starts in: <span className="text-rose-400 font-bold">{countdown}</span></p>
                </div>

                <div className="flex items-center gap-2 text-[9px] text-neutral-500 border-t border-white/5 pt-2.5 mt-1 font-mono">
                  <Video className="w-3.5 h-3.5" />
                  <span>Google Meet sync link</span>
                  <span>•</span>
                  <span>4 Attendees</span>
                </div>

                <button className="w-full py-2 bg-rose-550 hover:bg-rose-600 text-white font-sans font-bold text-[10px] rounded-lg transition-all cursor-pointer text-center">
                  Join Meeting Room
                </button>
              </Card>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
export default CalendarWorkspace;
