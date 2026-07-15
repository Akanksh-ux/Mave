import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Calendar, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface ScheduleEvent {
  id: string;
  timeStart: string;
  timeEnd: string;
  hourVal: number;
  durationHrs: number;
  title: string;
  type: 'focus' | 'meeting' | 'break';
  priority: 'High' | 'Medium' | 'Low';
  energy: string;
}

export const PremiumPlanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Empty state toggle simulation
  const [events, setEvents] = useState<ScheduleEvent[]>([
    { id: 'ev1', timeStart: '09:00 AM', timeEnd: '11:00 AM', hourVal: 9, durationHrs: 2, title: 'Deep Work focus session', type: 'focus', priority: 'High', energy: '⚡⚡⚡' },
    { id: 'ev2', timeStart: '11:30 AM', timeEnd: '12:30 PM', hourVal: 11.5, durationHrs: 1, title: 'Product Architecture sync', type: 'meeting', priority: 'High', energy: '⚡' },
    { id: 'ev3', timeStart: '02:00 PM', timeEnd: '03:30 PM', hourVal: 14, durationHrs: 1.5, title: 'DSA Practice questions', type: 'focus', priority: 'Medium', energy: '⚡⚡' },
    { id: 'ev4', timeStart: '04:30 PM', timeEnd: '05:30 PM', hourVal: 16.5, durationHrs: 1, title: 'Cardio interval sprint session', type: 'break', priority: 'Low', energy: '⚡⚡' }
  ]);

  // AI suggestions typewriter
  const [optimizationText, setOptimizationText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  // Drag simulation state
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragGhostY, setDragGhostY] = useState(0);

  // Focus day expansion
  const [activeDayIdx, setActiveDayIdx] = useState(2); // Wednesday default

  const hoursList = Array.from({ length: 18 }, (_, idx) => 6 + idx); // 6 AM to 11 PM

  // GSAP Entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.entrance-planner-header',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 }
      );

      tl.fromTo(
        '.entrance-planner-grid',
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1 },
        '-=0.4'
      );

      tl.fromTo(
        '.entrance-planner-widget',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.05 },
        '-=0.6'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // AI Optimization typewriter reveal
  useEffect(() => {
    const fullText = "Move your hardest work to 9:30 AM.\nSchedule gym after work.\nDelay low priority meeting.\nTake a 15-minute break at 3 PM.\n\nYou'll finish everything by 7:15 PM.";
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

  const handleGenerateDay = () => {
    setEvents([
      { id: 'ev1', timeStart: '09:00 AM', timeEnd: '11:00 AM', hourVal: 9, durationHrs: 2, title: 'Deep Work focus session', type: 'focus', priority: 'High', energy: '⚡⚡⚡' },
      { id: 'ev2', timeStart: '11:30 AM', timeEnd: '12:30 PM', hourVal: 11.5, durationHrs: 1, title: 'Product Architecture sync', type: 'meeting', priority: 'High', energy: '⚡' },
      { id: 'ev3', timeStart: '02:00 PM', timeEnd: '03:30 PM', hourVal: 14, durationHrs: 1.5, title: 'DSA Practice questions', type: 'focus', priority: 'Medium', energy: '⚡⚡' },
      { id: 'ev4', timeStart: '04:30 PM', timeEnd: '05:30 PM', hourVal: 16.5, durationHrs: 1, title: 'Cardio interval sprint session', type: 'break', priority: 'Low', energy: '⚡⚡' }
    ]);
  };

  const clearAllEvents = () => {
    setEvents([]);
  };

  // Drag interaction simulation handler
  const handleDragStart = (id: string, e: React.DragEvent) => {
    setDraggedId(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!containerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const yVal = e.clientY - rect.top;
    setDragGhostY(Math.floor(yVal / 40) * 40); // Snap spacing mockup
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedId) return;

    // Calculate new start time based on snap coordinates
    const snapHour = Math.floor(dragGhostY / 40) + 6;
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === draggedId
          ? {
              ...ev,
              hourVal: snapHour,
              timeStart: `${snapHour > 12 ? snapHour - 12 : snapHour}:00 ${snapHour >= 12 ? 'PM' : 'AM'}`,
              timeEnd: `${snapHour + ev.durationHrs > 12 ? snapHour + ev.durationHrs - 12 : snapHour + ev.durationHrs}:00 ${snapHour + ev.durationHrs >= 12 ? 'PM' : 'AM'}`
            }
          : ev
      )
    );

    setDraggedId(null);
  };

  return (
    <div ref={containerRef} className="grow flex flex-col gap-6 select-none font-sans text-xs pb-16">
      
      {/* Page Header */}
      <div className="entrance-planner-header flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Schedule Planner
          </h1>
          <p className="text-xs text-neutral-400 mt-2">
            Proactively coordinate focus times, meetings, and breaks based on biometric thresholds.
          </p>
        </div>

        <div className="flex gap-2">
          {events.length > 0 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={clearAllEvents}
              className="rounded-full border border-stroke text-neutral-400 hover:text-white cursor-pointer"
            >
              Clear Schedule
            </Button>
          )}
          <Button
            variant="accent"
            size="sm"
            onClick={handleGenerateDay}
            className="rounded-full cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate My Day</span>
          </Button>
        </div>
      </div>

      {/* Empty State visualizer */}
      {events.length === 0 ? (
        <Card className="entrance-planner-grid p-12 text-center flex flex-col items-center justify-center gap-4 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md">
          <div className="w-16 h-16 rounded-full bg-neutral-900 border border-stroke flex items-center justify-center text-neutral-500">
            <Calendar className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-sm font-heading font-semibold text-neutral-100">Your day is wide open</h3>
            <p className="text-[10px] text-neutral-500 mt-1 max-w-xs mx-auto leading-normal">
              You have no active schedule blocks mapped. Ask Maven to construct your optimal schedule.
            </p>
          </div>
          <button
            onClick={handleGenerateDay}
            className="px-5 py-2 accent-gradient text-black font-sans font-bold text-[11px] rounded-full hover:opacity-90 transition-all cursor-pointer"
          >
            Generate My Day
          </button>
        </Card>
      ) : (
        <>
          {/* Planner Widgets Row */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {[
              { label: "Today's Focus", val: '4.5 Hours', color: 'text-sky-400' },
              { label: 'Upcoming Meeting', val: '03:15 PM', color: 'text-rose-400' },
              { label: 'Energy Level', val: '⚡⚡ Active', color: 'text-amber-400' },
              { label: 'Completion Rate', val: '75%', color: 'text-emerald-400' },
              { label: 'Free Focus Time', val: '3 Hours', color: 'text-sky-300' },
              { label: 'AI Confidence', val: '94%', color: 'text-indigo-400' }
            ].map((widget, idx) => (
              <Card
                key={idx}
                className="entrance-planner-widget p-4 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col justify-between group hover:border-[#89AACC]/20 hover:scale-102 transition-all duration-300"
              >
                <span className="text-[9px] text-neutral-500 font-semibold uppercase tracking-wider block">{widget.label}</span>
                <span className={`text-base font-bold font-mono ${widget.color} mt-2.5 block`}>{widget.val}</span>
              </Card>
            ))}
          </div>

          {/* Core Layout Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Timeline scheduler (8 columns) */}
            <div className="entrance-planner-grid col-span-1 lg:col-span-8 flex flex-col gap-6">
              
              {/* Timeline Container */}
              <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-stroke pb-3">
                  <h3 className="text-sm font-heading font-semibold text-neutral-100">Daily Agenda</h3>
                  <span className="text-[9px] text-neutral-500 font-mono">Snap spacing: 1 hour</span>
                </div>

                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="relative select-none border border-stroke/40 rounded-2xl bg-neutral-950/20 p-2.5"
                >
                  
                  {/* Current Hour Indicator (Simulation: 11:15 AM) */}
                  <div className="absolute left-12 right-2 top-[220px] z-20 flex items-center gap-1.5 pointer-events-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                    <div className="h-px grow bg-rose-500/80" />
                    <span className="text-[8px] font-mono text-rose-450 bg-rose-950/40 px-1 rounded">11:15 AM</span>
                  </div>

                  {/* Render Hour Grid Lines */}
                  <div className="space-y-0.5">
                    {hoursList.map((hour) => {
                      const displayHour = hour > 12 ? hour - 12 : hour;
                      const ampm = hour >= 12 ? 'PM' : 'AM';
                      return (
                        <div key={hour} className="h-10 flex items-center relative border-b border-white/3 font-mono text-[9px] text-neutral-500">
                          <span className="w-10 select-none text-right pr-2">{displayHour} {ampm}</span>
                          <div className="grow h-full" />
                        </div>
                      );
                    })}
                  </div>

                  {/* Render Color Coded Events absolute overlay */}
                  {events.map((ev) => {
                    const topOffset = (ev.hourVal - 6) * 40 + 8;
                    const heightVal = ev.durationHrs * 40;
                    return (
                      <div
                        key={ev.id}
                        draggable
                        onDragStart={(e) => handleDragStart(ev.id, e)}
                        className={`
                          absolute left-12 right-4 rounded-xl border p-2 flex flex-col justify-between cursor-grab active:cursor-grabbing hover:scale-[1.005] hover:shadow-xl transition-all select-none
                          ${ev.type === 'focus' ? 'bg-sky-950/30 border-sky-800/40 text-sky-200' :
                            ev.type === 'meeting' ? 'bg-rose-950/25 border-rose-800/40 text-rose-200' :
                            'bg-neutral-900/60 border-stroke text-neutral-400'}
                        `}
                        style={{
                          top: `${topOffset}px`,
                          height: `${heightVal}px`
                        }}
                      >
                        <div className="flex justify-between items-start">
                          <div className="truncate">
                            <span className="text-[10px] font-semibold block truncate">{ev.title}</span>
                            <span className="text-[8px] opacity-60 font-mono block mt-0.5">{ev.timeStart} - {ev.timeEnd}</span>
                          </div>
                          <span className="text-[8px] font-mono opacity-80 uppercase bg-neutral-950/40 px-1 rounded shrink-0">{ev.priority}</span>
                        </div>
                        <span className="text-[8px] font-mono self-end opacity-85">{ev.energy}</span>
                      </div>
                    );
                  })}

                  {/* Drag ghost overlay outline */}
                  {draggedId && (
                    <div
                      className="absolute left-12 right-4 rounded-xl border border-dashed border-sky-500/50 bg-sky-950/10 pointer-events-none transition-all duration-75"
                      style={{
                        top: `${dragGhostY}px`,
                        height: `${events.find(e => e.id === draggedId)?.durationHrs || 1 * 40}px`
                      }}
                    />
                  )}

                </div>
              </Card>

              {/* Weekly Planner (Horizontal row) */}
              <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-stroke pb-3">
                  <h3 className="text-sm font-heading font-semibold text-neutral-100">Weekly Forecast</h3>
                  <span className="text-[9px] text-neutral-500 font-mono">July 12 - July 18</span>
                </div>

                <div className="grid grid-cols-7 gap-2 overflow-x-auto pb-2 no-scrollbar font-mono text-[9px] text-neutral-400">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                    <button
                      key={day}
                      onClick={() => setActiveDayIdx(idx)}
                      className={`
                        p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col gap-2
                        ${idx === activeDayIdx
                          ? 'border-[#89AACC]/20 bg-[#111827]/40 text-white scale-102 font-bold shadow-lg'
                          : 'border-stroke bg-[#09090b]/10 hover:border-neutral-700'
                        }
                      `}
                    >
                      <span className="text-[8px] block opacity-60 uppercase">{day}</span>
                      <span className="text-xs block font-bold text-neutral-150">{12 + idx}</span>
                      
                      {/* Sub stats */}
                      <div className="border-t border-white/5 pt-1.5 space-y-0.5">
                        <span className="block text-[8px] text-sky-400">{idx === 5 || idx === 6 ? '0h' : '6h'}</span>
                        <span className="block text-[8px] text-neutral-500">{idx === 5 || idx === 6 ? '0 tasks' : '6 tasks'}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right Column: AI Optimization card (4 columns) */}
            <div className="entrance-planner-grid col-span-1 lg:col-span-4 flex flex-col gap-6">
              
              {/* Suggestions Panel */}
              <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500">
                <div className="flex items-center gap-2 border-b border-stroke pb-3">
                  <Sparkles className="w-4.5 h-4.5 text-sky-400" />
                  <h3 className="text-xs font-heading font-semibold text-neutral-100">AI Optimization</h3>
                </div>

                <div className="text-[11px] leading-relaxed text-neutral-300 font-mono whitespace-pre-line bg-neutral-950/20 border border-stroke/40 rounded-xl p-3 min-h-[120px] relative">
                  {optimizationText}
                  {!isTypingComplete && (
                    <span className="inline-block w-1.5 h-3.5 bg-sky-400 ml-0.5 animate-pulse" />
                  )}
                </div>
              </Card>

              {/* Segment summary modules */}
              <div className="flex flex-col gap-4">
                
                {/* Morning block */}
                <div className="p-4 rounded-xl border border-stroke bg-neutral-950/20 flex justify-between items-start">
                  <div>
                    <span className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono font-semibold">Morning block</span>
                    <h4 className="text-xs font-semibold text-neutral-200 mt-1">Deep Work & Product Sync</h4>
                    <span className="text-[9px] text-neutral-400 mt-0.5 block">09:00 AM - 12:30 PM</span>
                  </div>
                  <span className="text-[9px] font-mono text-sky-400 bg-sky-950/20 border border-sky-900/30 px-1.5 py-0.2 rounded">⚡⚡⚡</span>
                </div>

                {/* Afternoon block */}
                <div className="p-4 rounded-xl border border-stroke bg-neutral-950/20 flex justify-between items-start">
                  <div>
                    <span className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono font-semibold">Afternoon block</span>
                    <h4 className="text-xs font-semibold text-neutral-200 mt-1">DSA Graph Practice</h4>
                    <span className="text-[9px] text-neutral-400 mt-0.5 block">02:00 PM - 03:30 PM</span>
                  </div>
                  <span className="text-[9px] font-mono text-sky-400 bg-sky-950/20 border border-sky-900/30 px-1.5 py-0.2 rounded">⚡⚡</span>
                </div>

                {/* Evening block */}
                <div className="p-4 rounded-xl border border-stroke bg-neutral-950/20 flex justify-between items-start">
                  <div>
                    <span className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono font-semibold">Evening block</span>
                    <h4 className="text-xs font-semibold text-neutral-200 mt-1">Sprint Cardio runs</h4>
                    <span className="text-[9px] text-neutral-400 mt-0.5 block">04:30 PM - 05:30 PM</span>
                  </div>
                  <span className="text-[9px] font-mono text-sky-400 bg-sky-950/20 border border-sky-900/30 px-1.5 py-0.2 rounded">⚡</span>
                </div>

              </div>

            </div>

          </div>
        </>
      )}

    </div>
  );
};
export default PremiumPlanner;
