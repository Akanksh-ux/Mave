import React from 'react';
import { Calendar as CalendarIcon, Clock, ShieldCheck } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export interface CalendarBlock {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  duration: string;
  category: 'focus' | 'meeting' | 'ledger' | 'fitness' | 'brief';
  autoScheduled?: boolean;
}

interface CalendarTimelineProps {
  blocks: CalendarBlock[];
}

export const CalendarTimeline: React.FC<CalendarTimelineProps> = ({ blocks }) => {
  const getCategoryStyles = (cat: CalendarBlock['category']) => {
    switch (cat) {
      case 'focus':
        return 'bg-rose-950/20 border-rose-900/40 text-rose-300';
      case 'meeting':
        return 'bg-amber-950/20 border-amber-900/40 text-amber-300';
      case 'ledger':
        return 'bg-emerald-950/20 border-emerald-900/40 text-emerald-300';
      case 'fitness':
        return 'bg-purple-950/20 border-purple-900/40 text-purple-300';
      case 'brief':
        return 'bg-sky-950/20 border-sky-900/40 text-sky-300';
    }
  };

  return (
    <Card className="grow flex flex-col h-full min-h-[400px]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-sky-400" />
          <h2 className="text-base font-heading font-semibold text-neutral-100">
            Timeline Auto-Scheduler
          </h2>
        </div>
        <Badge variant="accent">Motion Engine v2.5</Badge>
      </div>

      {/* Scheduler Alert Warning */}
      <div className="flex gap-2.5 p-3 rounded-lg border border-sky-900/30 bg-sky-950/10 mb-4 items-start select-none">
        <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div className="grow min-w-0">
          <div className="text-[10px] font-semibold text-sky-300 uppercase tracking-wide">
            Conflict Automatically Resolved
          </div>
          <p className="text-[11px] leading-relaxed text-sky-400/80 mt-0.5">
            Squeezed 30-min buffer between Vercel Sync and Cardiorespiratory run. Shuffled team meeting forward.
          </p>
        </div>
      </div>

      {/* Hourly Timeline */}
      <div className="grow space-y-4 overflow-y-auto pr-1 no-scrollbar max-h-[460px]">
        {blocks.map((block) => (
          <div key={block.id} className="relative pl-16 group select-none">
            {/* Time label on the left */}
            <div className="absolute left-0 top-1 text-[11px] font-mono text-neutral-500 font-semibold w-12 text-right">
              {block.startTime}
            </div>

            {/* Vertical timeline connector */}
            <div className="absolute left-[3.25rem] top-2 bottom-[-1.5rem] w-[1px] bg-neutral-900 group-last:bottom-full" />

            {/* Node circle indicator */}
            <div className="absolute left-[3.05rem] top-1.5 w-2 h-2 rounded-full border border-neutral-950 bg-neutral-800" />

            {/* Block content */}
            <div
              className={`
                p-3.5 rounded-xl border transition-all duration-300 hover:scale-[1.01] hover:shadow-md
                ${getCategoryStyles(block.category)}
              `}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold text-neutral-200">
                      {block.title}
                    </span>
                    {block.autoScheduled && (
                      <span className="text-[8px] font-mono bg-sky-950/40 text-sky-300 border border-sky-900/50 px-1 py-0.2 rounded font-semibold uppercase tracking-wider">
                        AI Scheduled
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 mt-1 font-mono">
                    <Clock className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{block.startTime} – {block.endTime}</span>
                    <span className="text-neutral-600">•</span>
                    <span>{block.duration}</span>
                  </div>
                </div>

                <span className="text-[9px] uppercase tracking-wider font-semibold opacity-60 font-mono">
                  {block.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
