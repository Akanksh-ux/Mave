import React, { useState } from 'react';
import { Sparkles, Calendar, Heart, Landmark, Check, AlertCircle, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface InboxItem {
  id: string;
  type: 'schedule' | 'finance' | 'fitness' | 'alert';
  title: string;
  desc: string;
  time: string;
  meta?: string;
  resolved: boolean;
}

interface InboxFeedProps {
  items: InboxItem[];
  onResolve: (id: string) => void;
}

export const InboxFeed: React.FC<InboxFeedProps> = ({ items, onResolve }) => {
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);

  const handleAction = (id: string) => {
    setResolvedIds((prev) => [...prev, id]);
    setTimeout(() => {
      onResolve(id);
    }, 400); // Allow fade out animation
  };

  const getIcon = (type: InboxItem['type']) => {
    switch (type) {
      case 'schedule':
        return <Calendar className="w-4 h-4 text-sky-400" />;
      case 'finance':
        return <Landmark className="w-4 h-4 text-emerald-400" />;
      case 'fitness':
        return <Heart className="w-4 h-4 text-rose-400" />;
      case 'alert':
        return <AlertCircle className="w-4 h-4 text-amber-400" />;
    }
  };

  const activeItems = items.filter(item => !item.resolved);

  return (
    <Card className="flex-1 flex flex-col h-full min-h-[400px]">
      <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-sky-400 animate-pulse" />
          <h2 className="text-base font-heading font-semibold text-neutral-100">
            Executive Actions & Briefs
          </h2>
        </div>
        <Badge variant="secondary">{activeItems.length} Urgent</Badge>
      </div>

      <div className="grow space-y-3.5 overflow-y-auto pr-1 no-scrollbar max-h-[480px]">
        {activeItems.length > 0 ? (
          activeItems.map((item) => {
            const isClosing = resolvedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`
                  p-4 rounded-xl border border-neutral-850 bg-neutral-950/40 relative overflow-hidden transition-all duration-300
                  ${isClosing ? 'opacity-0 scale-95 translate-x-4 max-h-0 py-0 my-0 border-0' : 'opacity-100'}
                  hover:border-neutral-800/80 hover:bg-neutral-950/60
                `}
              >
                <div className="flex items-start gap-3">
                  {/* Left Icon */}
                  <div className="p-2 rounded-lg bg-[#111827] border border-neutral-800 shrink-0">
                    {getIcon(item.type)}
                  </div>

                  {/* Body */}
                  <div className="grow min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-neutral-200 truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-neutral-500 shrink-0 font-mono">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed mb-3">
                      {item.desc}
                    </p>

                    {/* Metadata / Details */}
                    {item.meta && (
                      <div className="text-[10px] font-mono text-sky-300/80 bg-sky-950/20 border border-sky-900/30 px-2.5 py-1 rounded mb-3 max-w-max select-none">
                        {item.meta}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleAction(item.id)}
                        className="py-1 px-3 text-[11px] h-7 bg-neutral-900 border border-neutral-800 text-neutral-200 hover:bg-white hover:text-black hover:border-white transition-all cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Accept Proposal</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="py-1 px-2.5 text-[11px] h-7 text-neutral-500 hover:text-neutral-300 cursor-pointer"
                      >
                        <span>Postpone</span>
                        <ArrowRight className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-neutral-500">
            <div className="w-12 h-12 rounded-full border border-dashed border-neutral-850 flex items-center justify-center mb-3">
              <Check className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-xs font-heading">All executive briefs cleared.</p>
            <p className="text-[10px] opacity-60 mt-1">Maven has fully optimized your day.</p>
          </div>
        )}
      </div>
    </Card>
  );
};
