import React, { useState } from 'react';
import { Search, Bell, LogOut, User, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DashboardNavbarProps {
  onOpenCommandBar: () => void;
}

export const DashboardNavbar: React.FC<DashboardNavbarProps> = ({
  onOpenCommandBar,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifications = [
    { title: 'AI Block Rescheduled', desc: 'Shifted Vercel Sync forward by 30 mins.', time: '10m ago' },
    { title: 'Ledger Audit flag', desc: 'Detected 3 idle SaaS renewals renewing tomorrow.', time: '1h ago' },
    { title: 'Hydration reminder', desc: 'Cardiovascular energy optimal. Log 250ml water.', time: '2h ago' },
    { title: 'Productivity milestone', desc: 'Weekly deep focus hours reached 18h limit.', time: '4h ago' }
  ];

  return (
    <header className="h-[72px] sticky top-0 z-30 w-full border-b border-stroke bg-[#09090b]/60 backdrop-blur-md flex items-center justify-between px-6 select-none font-sans">
      
      {/* Search Input Container */}
      <div className="flex-1 max-w-md relative mr-4 pl-12 lg:pl-0">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          onClick={onOpenCommandBar}
          placeholder="Search tasks, meetings, notes..."
          className="w-full h-10 pl-9 pr-4 rounded-xl bg-surface/50 border border-stroke text-xs text-text-primary placeholder-neutral-500 focus:outline-none focus:border-[#89AACC]/40 hover:border-neutral-700/80 transition-all select-none cursor-pointer"
        />
      </div>

      {/* Action Row */}
      <div className="flex items-center gap-3">
        {/* Command Palette trigger */}
        <button
          onClick={onOpenCommandBar}
          className="hidden sm:flex items-center gap-1.5 px-3 h-10 rounded-xl bg-surface/50 border border-stroke text-neutral-400 hover:text-white hover:border-neutral-700/80 transition-all text-xs font-medium cursor-pointer"
        >
          <span>Console</span>
          <span className="font-mono text-[9px] bg-neutral-900 border border-stroke px-1 py-0.5 rounded text-neutral-500">
            ⌘K
          </span>
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-10 h-10 rounded-xl bg-surface/50 border border-stroke hover:border-neutral-700/80 flex items-center justify-center text-neutral-400 hover:text-white transition-all cursor-pointer relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
            <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />
          </button>

          {/* Notif Dropdown */}
          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-80 rounded-xl border border-stroke bg-surface/95 backdrop-blur-xl p-2 shadow-2xl space-y-1.5 z-40"
              >
                <div className="flex justify-between items-center px-2 py-1 border-b border-white/5">
                  <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">
                    Notifications (4)
                  </span>
                  <span className="text-[9px] text-sky-400 cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="max-h-60 overflow-y-auto space-y-1 pr-1 no-scrollbar">
                  {notifications.map((item, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-neutral-950/40 border border-stroke/40 flex flex-col gap-0.5">
                      <div className="flex justify-between items-center text-[10px] font-semibold text-neutral-200">
                        <span>{item.title}</span>
                        <span className="text-[8px] text-neutral-500 font-mono font-normal">{item.time}</span>
                      </div>
                      <p className="text-[10px] text-neutral-400 leading-normal">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Avatar */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-900 to-teal-800 flex items-center justify-center border border-stroke cursor-pointer shrink-0"
          >
            <span className="font-heading font-medium text-xs text-neutral-300">JD</span>
          </button>

          {/* Profile Dropdown */}
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-48 rounded-xl border border-stroke bg-surface/95 backdrop-blur-xl p-1 shadow-2xl space-y-0.5 z-40"
              >
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-2 p-2 text-left text-xs rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800/40 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Profile Settings</span>
                </button>
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-2 p-2 text-left text-xs rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800/40 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>System Preferences</span>
                </button>
                <button
                  onClick={() => setProfileOpen(false)}
                  className="w-full flex items-center gap-2 p-2 text-left text-xs rounded-lg text-rose-400 hover:bg-rose-950/25 cursor-pointer border-t border-white/5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </header>
  );
};
export default DashboardNavbar;
