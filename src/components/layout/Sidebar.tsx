import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calendar, Flame, Target, Sparkles, CheckCircle2,
  FileText, Landmark, Heart, Settings, ChevronDown, User, LogOut, Menu, X, BarChart3
} from 'lucide-react';

interface SidebarProps {
  aiStatus: 'idle' | 'thinking' | 'suggesting';
}

export const Sidebar: React.FC<SidebarProps> = ({
  aiStatus,
}) => {
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [currentWorkspace, setCurrentWorkspace] = useState('Personal Workspace');
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Planner', path: '/planner', icon: Sparkles },
    { name: 'Calendar', path: '/schedule', icon: Calendar },
    { name: 'Tasks', path: '/focus', icon: Flame },
    { name: 'Goals', path: '/goals', icon: Target },
    { name: 'Habits', path: '/habits', icon: CheckCircle2 },
    { name: 'Focus', path: '/focus-block', icon: ClockIcon }, // Clock custom icon
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Notes', path: '/notes', icon: FileText },
    { name: 'Documents', path: '/knowledge', icon: FileText },
    { name: 'Finance', path: '/ledger', icon: Landmark },
    { name: 'Fitness', path: '/biometrics', icon: Heart },
    { name: 'AI Chat', path: '/ai-chat', icon: Sparkles },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const workspaces = ['Personal Workspace', 'Startup Workspace', 'Enterprise Workspace'];

  const toggleWorkspace = () => setWorkspaceOpen(!workspaceOpen);
  const toggleProfile = () => setProfileOpen(!profileOpen);

  return (
    <>
      {/* Mobile Toggle Trigger (Hidden on Desktop) */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2.5 rounded-full border border-stroke bg-surface/80 backdrop-blur-md text-text-primary hover:bg-neutral-800 transition-colors shadow-lg cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Panel container */}
      <aside
        className={`
          w-[280px] border-r border-stroke bg-[#09090b]/80 backdrop-blur-2xl flex flex-col h-screen shrink-0 sticky top-0 font-sans z-40 transition-transform duration-300
          fixed lg:translate-x-0 lg:static inset-y-0 left-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo & Brand Header */}
        <div className="p-5 border-b border-stroke/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* Animated Logo */}
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1, boxShadow: '0 0 12px rgba(137,170,204,0.45)' }}
              transition={{ duration: 0.6 }}
              className="w-8 h-8 rounded-full p-[1px] bg-gradient-to-r from-[#89AACC] to-[#4E85BF] flex items-center justify-center cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-bg flex items-center justify-center">
                <span className="font-heading font-extrabold text-[10px] text-text-primary select-none">M</span>
              </div>
            </motion.div>
            <span className="font-heading font-semibold text-base text-neutral-100 tracking-tight">
              Maven
            </span>
          </div>

          {/* AI Pulse Badge */}
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full animate-ai-pulse ${
              aiStatus === 'thinking' ? 'bg-amber-400' :
              aiStatus === 'suggesting' ? 'bg-sky-400' :
              'bg-emerald-400'
            }`} />
            <span className="text-[9px] text-neutral-500 font-medium font-sans">
              {aiStatus === 'thinking' ? 'THINKING' :
               aiStatus === 'suggesting' ? 'SUGGESTING' : 'STANDBY'}
            </span>
          </div>
        </div>

        {/* Workspace Dropdown Switcher */}
        <div className="px-4 py-3 relative border-b border-stroke/40">
          <button
            onClick={toggleWorkspace}
            className="w-full flex items-center justify-between p-2 rounded-xl bg-neutral-905/30 border border-stroke/85 hover:border-neutral-700/80 text-left text-xs font-sans text-neutral-300 transition-all select-none cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-[9px]">P</div>
              <span className="font-medium truncate max-w-[150px]">{currentWorkspace}</span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${workspaceOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Workspace Expand */}
          <AnimatePresence>
            {workspaceOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-4 right-4 top-14 mt-1 z-30 rounded-xl border border-stroke bg-surface/95 backdrop-blur-xl p-1.5 shadow-2xl space-y-0.5"
              >
                {workspaces.map((ws) => (
                  <button
                    key={ws}
                    onClick={() => {
                      setCurrentWorkspace(ws);
                      setWorkspaceOpen(false);
                    }}
                    className={`w-full p-2 text-left text-xs rounded-lg transition-colors cursor-pointer ${
                      currentWorkspace === ws ? 'bg-stroke/60 text-white font-medium' : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'
                    }`}
                  >
                    {ws}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Sidebar links */}
        <nav className="grow px-3 py-3 flex flex-col gap-0.5 overflow-y-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `
                  flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all font-medium group select-none relative
                  ${isActive
                    ? 'text-white font-semibold bg-stroke/50 border border-neutral-800'
                    : 'text-neutral-400 border border-transparent hover:text-white hover:bg-neutral-900/30'
                  }
                `}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 transition-transform" />
                  <span>{item.name}</span>
                </div>
                {/* Active smoothly moves overlay indicator if active */}
                {/* Micro active glow indicator */}
              </NavLink>
            );
          })}
        </nav>

        {/* Upgrade Card Pro */}
        <div className="p-4 border-t border-stroke/40 select-none">
          <div className="p-3.5 rounded-2xl border border-[#89AACC]/15 bg-sky-950/10 relative overflow-hidden flex flex-col gap-2.5">
            <div className="absolute top-0 right-0 p-1">
              <Sparkles className="w-3 h-3 text-sky-400 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] font-semibold text-neutral-200 tracking-wider uppercase">
                Unlock Maven Pro
              </div>
              <p className="text-[9px] text-neutral-400 mt-0.5 leading-normal">
                AI Automation, unlimited projects & biometrics forecasting.
              </p>
            </div>
            <button className="w-full py-1.5 rounded-lg accent-gradient text-black font-sans font-bold text-[10px] hover:opacity-90 active:scale-98 transition-all cursor-pointer text-center">
              Upgrade Pro
            </button>
          </div>
        </div>

        {/* User Profile Footer dropdown */}
        <div className="p-4 border-t border-stroke/60 relative bg-neutral-950/20">
          <button
            onClick={toggleProfile}
            className="w-full flex items-center justify-between p-1 rounded-xl hover:bg-neutral-900/30 text-left cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-900 to-teal-800 flex items-center justify-center border border-stroke shrink-0">
                <span className="font-heading font-medium text-xs text-neutral-300">JD</span>
              </div>
              <div className="grow min-w-0 leading-tight">
                <div className="text-xs font-semibold text-neutral-200 truncate">Jonathan Doe</div>
                <span className="text-[9px] text-neutral-500 font-sans tracking-wide">EXECUTIVE</span>
              </div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
          </button>

          {/* Profile Dropdown Expand */}
          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-4 right-4 bottom-16 z-30 rounded-xl border border-stroke bg-surface/95 backdrop-blur-xl p-1 shadow-2xl space-y-0.5 font-sans"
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
                  className="w-full flex items-center gap-2 p-2 text-left text-xs rounded-lg text-rose-400 hover:bg-rose-950/25 cursor-pointer border-t border-white/5"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Log out</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </aside>
    </>
  );
};

// Simple custom Clock Icon for Focus view
const ClockIcon = (props: any) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
