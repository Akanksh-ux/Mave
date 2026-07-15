import React, { useState, useEffect, useRef } from 'react';
import { Search, Calendar, Landmark, Heart, FileText, Sparkles, Terminal, Flame } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface CommandBarProps {
  isOpen: boolean;
  onClose: () => void;
  onExecuteCommand: (cmd: string) => void;
}

export const CommandBar: React.FC<CommandBarProps> = ({
  isOpen,
  onClose,
  onExecuteCommand,
}) => {
  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSearch('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const commands = [
    { id: 'schedule', title: 'Schedule Auto-Timeblock', desc: 'Let AI block out 2 hours for deep work', icon: Calendar, category: 'Assistant' },
    { id: 'note', title: 'Create Quick Knowledge Note', desc: 'Add reference docs or links to Notion', icon: FileText, category: 'Documents' },
    { id: 'expense', title: 'Log Expense / Invoice', desc: 'Track ledger cash flow immediately', icon: Landmark, category: 'Ledger' },
    { id: 'focus', title: 'Trigger Deep Focus Mode', desc: 'Set screens to dark, start timers, block notifications', icon: Flame, category: 'Assistant' },
    { id: 'fitness', title: 'Log Hydration or Workout', desc: 'Add 500ml water or log biometric activity', icon: Heart, category: 'Biometrics' },
    { id: 'summary', title: 'Request AI Morning Briefing', desc: 'Generate executive summary of schedule & priorities', icon: Sparkles, category: 'Assistant' },
  ];

  const filteredCommands = commands.filter(cmd =>
    cmd.title.toLowerCase().includes(search.toLowerCase()) ||
    cmd.desc.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          {/* Overlay click to close */}
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-xl border border-neutral-800 bg-[#111827] shadow-2xl z-10"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 border-b border-neutral-800/80 bg-neutral-900/40">
              <Search className="w-5 h-5 text-neutral-500 shrink-0" />
              <input
                ref={inputRef}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Type a command or ask Maven..."
                className="w-full h-12 bg-transparent text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none"
              />
              <div className="flex items-center gap-1 text-[10px] text-neutral-500 border border-neutral-800 px-1.5 py-0.5 rounded bg-neutral-950 font-mono">
                ESC
              </div>
            </div>

            {/* Suggestions list */}
            <div className="max-h-72 overflow-y-auto p-2 no-scrollbar">
              {filteredCommands.length > 0 ? (
                <div>
                  <div className="px-2 py-1 text-[10px] uppercase tracking-wider text-neutral-500 font-semibold font-sans">
                    Commands
                  </div>
                  {filteredCommands.map((cmd) => {
                    const Icon = cmd.icon;
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => {
                          onExecuteCommand(cmd.id);
                          onClose();
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-neutral-800/50 hover:text-white transition-all group"
                      >
                        <div className="p-2 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 group-hover:text-white group-hover:bg-neutral-850">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="grow">
                          <div className="text-sm font-medium text-neutral-200 group-hover:text-white">
                            {cmd.title}
                          </div>
                          <div className="text-xs text-neutral-500 group-hover:text-neutral-400">
                            {cmd.desc}
                          </div>
                        </div>
                        <div className="text-xs text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                          ⏎ Run
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-neutral-500">
                  <Terminal className="w-8 h-8 mb-2 opacity-40 text-neutral-400" />
                  <p className="text-sm">No command matches "{search}"</p>
                  <p className="text-xs opacity-60 mt-1">Press enter to ask Maven directly</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2 border-t border-neutral-800/80 bg-neutral-900/40 text-[10px] text-neutral-500 font-sans">
              <div className="flex items-center gap-1.5">
                <span>Select</span>
                <span className="font-mono bg-neutral-950 px-1 py-0.5 rounded border border-neutral-800">↑↓</span>
                <span>Run</span>
                <span className="font-mono bg-neutral-950 px-1 py-0.5 rounded border border-neutral-800">↵</span>
              </div>
              <div className="flex items-center gap-1">
                <span>Console mode: </span>
                <span className="text-sky-400 font-semibold">Active</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
