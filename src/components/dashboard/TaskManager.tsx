import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame, Sparkles, Plus, Search, Filter,
  CheckCircle2, HelpCircle, Layers, ListTodo, Calendar, Grid,
  Paperclip, MessageSquare, X
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

interface TaskItem {
  id: string;
  title: string;
  desc: string;
  status: 'Backlog' | 'ToDo' | 'InProgress' | 'Completed';
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  estTime: string;
  subtaskCount: number;
  subtaskDone: number;
  comments: number;
  attachments: number;
  aiBadge?: string;
  category: 'Work' | 'Personal' | 'Interview Prep';
}

export const TaskManager: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<'Kanban' | 'List' | 'Timeline' | 'Grid'>('Kanban');
  const [searchVal, setSearchVal] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  // Statistics counters
  const [compVal, setCompVal] = useState(0);
  const [pendVal, setPendVal] = useState(0);
  const [overdueVal, setOverdueVal] = useState(0);
  const [rateVal, setRateVal] = useState(0);

  // Selected task detail drawer
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  // Task database
  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: 't1', title: 'System Design Revision', desc: 'Review scalability, CAP theorem, and caching parameters.', status: 'ToDo', priority: 'High', dueDate: 'Tomorrow', estTime: '2h', subtaskCount: 10, subtaskDone: 8, comments: 4, attachments: 2, aiBadge: 'Priority Recommended', category: 'Interview Prep' },
    { id: 't2', title: 'DSA Caching mock prep', desc: 'Practice LRU Cache eviction algorithms.', status: 'InProgress', priority: 'High', dueDate: 'Today', estTime: '1h', subtaskCount: 5, subtaskDone: 3, comments: 2, attachments: 1, aiBadge: 'Start now', category: 'Interview Prep' },
    { id: 't3', title: 'Vercel Edge routes sync', desc: 'Sync static API assets coordinates with route headers.', status: 'Backlog', priority: 'Medium', dueDate: 'July 20', estTime: '3h', subtaskCount: 8, subtaskDone: 2, comments: 1, attachments: 0, category: 'Work' },
    { id: 't4', title: 'Hydration log habits', desc: 'Log water checkpoints inside the Oura ledger.', status: 'Completed', priority: 'Low', dueDate: 'Completed', estTime: '15m', subtaskCount: 1, subtaskDone: 1, comments: 0, attachments: 0, category: 'Personal' }
  ]);

  // Drag & drop mockup states
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [hoveredCol, setHoveredCol] = useState<string | null>(null);

  // AI Task Breakdown generator simulation
  const [aiBreakdownList, setAiBreakdownList] = useState<string[]>([]);
  const [isGeneratingBreakdown, setIsGeneratingBreakdown] = useState(false);

  // GSAP count-up trigger
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      gsap.fromTo(
        '.entrance-task-anim',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      );

      // Counters
      const counts = { comp: 0, pend: 0, overdue: 0, rate: 0 };
      gsap.to(counts, {
        comp: 28,
        pend: 12,
        overdue: 2,
        rate: 94,
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: () => {
          setCompVal(Math.floor(counts.comp));
          setPendVal(Math.floor(counts.pend));
          setOverdueVal(Math.floor(counts.overdue));
          setRateVal(Math.floor(counts.rate));
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const handleDragStart = (id: string, e: React.DragEvent) => {
    setDraggedId(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (col: TaskItem['status'], e: React.DragEvent) => {
    e.preventDefault();
    setHoveredCol(col);
  };

  const handleDrop = (col: TaskItem['status'], e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedId) return;

    setTasks((prev) =>
      prev.map((t) => (t.id === draggedId ? { ...t, status: col } : t))
    );

    setDraggedId(null);
    setHoveredCol(null);
  };

  // Simulate AI task breakdown generator
  const triggerAiBreakdown = (_title: string) => {
    setIsGeneratingBreakdown(true);
    setAiBreakdownList([]);

    const steps = [
      'Review CAP Theorem constraints',
      'Optimize database scaling thresholds',
      'Implement global CDN caching parameters',
      'Run mock behavioral reviews'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      setAiBreakdownList((prev) => [...prev, steps[currentStep]]);
      currentStep++;
      if (currentStep >= steps.length) {
        clearInterval(interval);
        setIsGeneratingBreakdown(false);
      }
    }, 450);
  };

  const activeTask = tasks.find(t => t.id === activeTaskId);

  return (
    <div ref={containerRef} className="grow flex flex-col gap-6 select-none font-sans text-xs relative pb-20">
      
      {/* Header section */}
      <div className="entrance-task-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-neutral-100 leading-none">
            Tasks
          </h1>
          <p className="text-xs text-neutral-400 mt-2">
            Organize priorities, backlog projects, and compile subtask checklists with Maven AI.
          </p>
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" className="rounded-full cursor-pointer bg-white text-black hover:bg-neutral-200">
            <Plus className="w-3.5 h-3.5" />
            <span>New Task</span>
          </Button>
          <Button variant="secondary" size="sm" className="rounded-full border border-stroke text-neutral-400 hover:text-white cursor-pointer">
            <span>Import</span>
          </Button>
          <Button variant="secondary" size="sm" className="rounded-full border border-stroke text-neutral-400 hover:text-white cursor-pointer">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter</span>
          </Button>
        </div>
      </div>

      {/* Task Statistics row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Completed tasks', val: compVal, color: 'text-emerald-400' },
          { label: 'Pending focus tasks', val: pendVal, color: 'text-sky-400' },
          { label: 'Overdue deadlines', val: overdueVal, color: 'text-rose-500' },
          { label: 'Weekly Completion Rate', val: `${rateVal}%`, color: 'text-indigo-400' }
        ].map((stat, idx) => (
          <Card key={idx} className="entrance-task-anim p-4 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col justify-between hover:scale-102 transition-transform duration-300">
            <span className="text-[9px] text-neutral-500 font-semibold uppercase tracking-wider block">{stat.label}</span>
            <span className={`text-base font-bold font-mono ${stat.color} mt-2 block`}>{stat.val}</span>
          </Card>
        ))}
      </div>

      {/* Filter and View switcher */}
      <div className="entrance-task-anim flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stroke pb-4 mt-2">
        
        {/* View Switcher segment controller */}
        <div className="flex gap-1.5 bg-neutral-900 border border-stroke p-1 rounded-xl">
          {([
            { id: 'Kanban', icon: Layers },
            { id: 'List', icon: ListTodo },
            { id: 'Timeline', icon: Calendar },
            { id: 'Grid', icon: Grid }
          ] as const).map((view) => {
            const Icon = view.icon;
            return (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
                  activeView === view.id ? 'bg-stroke text-white' : 'text-neutral-500 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{view.id}</span>
              </button>
            );
          })}
        </div>

        {/* Expandable Search Input */}
        <div className="relative w-full md:w-64">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-500">
            <Search className="w-4 h-4" />
          </div>
          <input
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Search tasks, labels or projects..."
            className="w-full h-9 pl-9 pr-4 rounded-xl bg-[#09090b]/40 border border-stroke text-[11px] text-text-primary placeholder-neutral-500 focus:outline-none focus:border-sky-500/50"
          />
        </div>
      </div>

      {/* Filters Chips row */}
      <div className="entrance-task-anim flex flex-wrap gap-1.5">
        {['High Priority', 'Today', 'This Week', 'Completed', 'AI Suggested', 'Work', 'Personal', 'Interview Prep'].map((f) => (
          <button
            key={f}
            onClick={() => setSelectedFilter(selectedFilter === f ? null : f)}
            className={`
              px-3 py-1 rounded-full text-[9px] font-semibold border transition-all cursor-pointer
              ${selectedFilter === f
                ? 'bg-sky-400/20 text-sky-300 border-sky-400/40 font-bold'
                : 'bg-neutral-900 border-stroke text-neutral-400 hover:border-neutral-700'
              }
            `}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Main Layout Splitting: Kanban Board/Lists + AI panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Central Workspace (8 columns equivalent) */}
        <div className="entrance-task-anim col-span-1 lg:col-span-8 flex flex-col gap-6">
          
          {activeView === 'Kanban' && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {(['Backlog', 'ToDo', 'InProgress', 'Completed'] as const).map((col) => (
                <div
                  key={col}
                  onDragOver={(e) => handleDragOver(col, e)}
                  onDrop={(e) => handleDrop(col, e)}
                  className={`
                    p-3 rounded-2xl bg-neutral-950/20 border border-stroke/60 flex flex-col gap-3 min-h-[300px] transition-colors
                    ${hoveredCol === col ? 'bg-sky-950/15 border-[#89AACC]/20' : ''}
                  `}
                >
                  {/* Column Header */}
                  <div className="flex justify-between items-center border-b border-white/5 pb-2 font-mono text-[9px]">
                    <span className="font-semibold text-neutral-400 uppercase tracking-widest">{col}</span>
                    <Badge variant="secondary" className="px-1.5 py-0.2 rounded font-normal text-[8px] bg-neutral-900">
                      {tasks.filter(t => t.status === col).length}
                    </Badge>
                  </div>

                  {/* Column Task Cards */}
                  <div className="flex flex-col gap-2.5">
                    {tasks.filter(t => t.status === col).map((task) => (
                      <Card
                        key={task.id}
                        draggable
                        onDragStart={(e) => handleDragStart(task.id, e)}
                        onClick={() => setActiveTaskId(task.id)}
                        className="p-3.5 bg-surface/50 border border-stroke rounded-[20px] backdrop-blur hover:border-[#89AACC]/20 hover:scale-[1.01] hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col gap-2 relative overflow-hidden"
                      >
                        {task.aiBadge && (
                          <span className="absolute top-0 right-0 text-[7px] font-mono font-semibold bg-sky-950/30 text-sky-400 border-l border-b border-sky-900/30 px-2 py-0.5 rounded-bl uppercase tracking-wider">
                            {task.aiBadge}
                          </span>
                        )}

                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-neutral-200 truncate">{task.title}</span>
                          </div>
                          <p className="text-[10px] text-neutral-500 mt-0.5 line-clamp-2 leading-relaxed">
                            {task.desc}
                          </p>
                        </div>

                        {/* Progress Bar for subtasks */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[8px] text-neutral-500 font-mono">
                            <span>Subtasks</span>
                            <span>{task.subtaskDone} / {task.subtaskCount}</span>
                          </div>
                          <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden">
                            <div className="bg-sky-400 h-full rounded-full" style={{ width: `${(task.subtaskDone/task.subtaskCount)*100}%` }} />
                          </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-white/5 pt-2 mt-1">
                          <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded uppercase ${
                            task.priority === 'High' ? 'bg-rose-950/20 text-rose-300 border border-rose-900/30' :
                            task.priority === 'Medium' ? 'bg-amber-950/20 text-amber-300 border border-amber-900/30' :
                            'bg-neutral-900 text-neutral-500 border border-stroke'
                          }`}>
                            {task.priority}
                          </span>

                          <div className="flex items-center gap-2 text-neutral-500 text-[9px] font-mono">
                            <span className="flex items-center gap-0.5"><MessageSquare className="w-3 h-3" /> {task.comments}</span>
                            <span className="flex items-center gap-0.5"><Paperclip className="w-3 h-3" /> {task.attachments}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeView === 'List' && (
            <Card className="p-6 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md">
              <table className="w-full text-left font-sans">
                <thead>
                  <tr className="border-b border-stroke pb-2 text-[9px] text-neutral-500 uppercase tracking-widest font-mono">
                    <th className="py-2">Task</th>
                    <th className="py-2">Priority</th>
                    <th className="py-2">Category</th>
                    <th className="py-2">Due Date</th>
                    <th className="py-2">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {tasks.map((task) => (
                    <tr
                      key={task.id}
                      onClick={() => setActiveTaskId(task.id)}
                      className="text-neutral-300 hover:text-white hover:bg-neutral-900/20 transition-all cursor-pointer group"
                    >
                      <td className="py-3 pr-2 font-semibold truncate max-w-[200px]">{task.title}</td>
                      <td className="py-3">
                        <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded uppercase ${
                          task.priority === 'High' ? 'bg-rose-950/20 text-rose-300 border border-rose-900/30' : 'bg-neutral-900 text-neutral-500'
                        }`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="py-3 text-[10px] text-neutral-400 font-mono">{task.category}</td>
                      <td className="py-3 text-[10px] text-neutral-400 font-mono">{task.dueDate}</td>
                      <td className="py-3">
                        <div className="w-20 bg-neutral-900 h-1 rounded-full overflow-hidden">
                          <div className="bg-sky-400 h-full rounded-full" style={{ width: `${(task.subtaskDone/task.subtaskCount)*100}%` }} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}

          {(activeView === 'Timeline' || activeView === 'Grid') && (
            <Card className="p-8 text-center bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md">
              <div className="flex flex-col items-center justify-center gap-2">
                <HelpCircle className="w-8 h-8 text-neutral-500" />
                <h4 className="text-xs font-semibold text-neutral-200">View format active</h4>
                <p className="text-[10px] text-neutral-500 max-w-xs mt-1 leading-normal">
                  You are viewing mock timelines. Expand Kanban Board/List formats to toggle task states.
                </p>
              </div>
            </Card>
          )}

        </div>

        {/* Right Side: AI Assistant Panel (4 columns equivalent) */}
        <div className="entrance-task-anim col-span-1 lg:col-span-4 flex flex-col gap-6">
          
          {/* AI Priority Recommendation card */}
          <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4 group hover:border-[#89AACC]/20 transition-all duration-500 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-1">
              <Sparkles className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
            </div>
            
            <div className="flex items-center gap-2 border-b border-stroke pb-3">
              <Flame className="w-4.5 h-4.5 text-rose-500" />
              <h3 className="text-xs font-heading font-semibold text-neutral-100">Recommended Next Task</h3>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-neutral-200">Complete System Design before lunch</h4>
              <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">
                Estimated completion: <span className="text-neutral-300 font-mono font-semibold">1h 42m</span>. Confidence index: <span className="text-sky-300 font-mono font-semibold">94%</span>.
              </p>
            </div>
            <button
              onClick={() => triggerAiBreakdown('System Design')}
              className="w-full py-2 accent-gradient text-black font-sans font-bold text-[10px] rounded-lg hover:opacity-90 active:scale-98 transition-all cursor-pointer text-center"
            >
              Analyze Task Breakdown
            </button>
          </Card>

          {/* AI Task Breakdown Card */}
          {(aiBreakdownList.length > 0 || isGeneratingBreakdown) && (
            <Card className="p-5 bg-surface/50 border border-stroke rounded-[28px] backdrop-blur-md flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-stroke pb-3">
                <span className="text-[9px] text-neutral-400 font-mono font-semibold uppercase tracking-wider">AI Subtask Decomposition</span>
                {isGeneratingBreakdown && <span className="text-[8px] text-sky-400 animate-pulse font-mono">GEN...</span>}
              </div>

              <div className="space-y-3 font-mono text-[10px]">
                {aiBreakdownList.map((step, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded bg-neutral-905/30 border border-stroke text-neutral-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span className="truncate">{step}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}

        </div>

      </div>

      {/* Task Details Drawer Overlay */}
      <AnimatePresence>
        {activeTaskId && activeTask && (
          <>
            {/* Backdrop */}
            <div
              onClick={() => setActiveTaskId(null)}
              className="fixed inset-0 bg-[#09090b]/40 backdrop-blur-sm z-45"
            />
            {/* Drawer sheet */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed inset-y-0 right-0 w-full sm:w-[460px] bg-surface/95 border-l border-stroke backdrop-blur-xl p-6 shadow-2xl z-50 flex flex-col justify-between overflow-y-auto no-scrollbar font-sans"
            >
              <div className="space-y-6">
                
                {/* Drawer Header */}
                <div className="flex justify-between items-start border-b border-stroke pb-4">
                  <div>
                    <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest block">Task Workspace Details</span>
                    <h2 className="text-base font-semibold text-neutral-100 mt-1">{activeTask.title}</h2>
                  </div>
                  <button
                    onClick={() => setActiveTaskId(null)}
                    className="p-1 rounded bg-neutral-900 border border-stroke text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Status Priority parameters */}
                <div className="grid grid-cols-2 gap-4 text-[10px] font-mono">
                  <div className="p-2.5 rounded-lg bg-neutral-900/40 border border-stroke text-neutral-400">
                    <span>Priority:</span>
                    <span className="float-right font-bold text-neutral-200 uppercase">{activeTask.priority}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-neutral-900/40 border border-stroke text-neutral-400">
                    <span>Estimated:</span>
                    <span className="float-right font-bold text-neutral-200">{activeTask.estTime}</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <span className="text-[9px] text-neutral-500 font-semibold uppercase tracking-wider block">Description</span>
                  <p className="text-xs text-neutral-350 mt-1.5 leading-relaxed bg-neutral-950/20 border border-stroke/40 rounded-xl p-3.5">
                    {activeTask.desc}
                  </p>
                </div>

                {/* Subtask progress */}
                <div className="space-y-3">
                  <span className="text-[9px] text-neutral-500 font-semibold uppercase tracking-wider block">Subtasks checklist</span>
                  <div className="space-y-2 font-mono text-[10px]">
                    {Array.from({ length: activeTask.subtaskCount }).map((_, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-neutral-905/30 border border-stroke/40">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className={`w-3.5 h-3.5 ${idx < activeTask.subtaskDone ? 'text-emerald-400' : 'text-neutral-600'}`} />
                          <span className="text-neutral-300">Milestone step {idx + 1}</span>
                        </div>
                        <span className="text-neutral-500">{idx < activeTask.subtaskDone ? 'Verified' : 'Pending'}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action buttons footer */}
              <div className="pt-4 border-t border-stroke mt-6 flex gap-2 shrink-0">
                <Button
                  onClick={() => {
                    setTasks((prev) =>
                      prev.map((t) => (t.id === activeTask.id ? { ...t, status: 'Completed', subtaskDone: t.subtaskCount } : t))
                    );
                    setActiveTaskId(null);
                  }}
                  variant="primary"
                  className="grow rounded-lg py-2 cursor-pointer bg-white text-black hover:bg-neutral-200 text-[10px] font-sans font-bold text-center"
                >
                  Mark Complete
                </Button>
                <Button
                  onClick={() => setActiveTaskId(null)}
                  variant="secondary"
                  className="grow rounded-lg py-2 border border-stroke text-neutral-400 hover:text-white cursor-pointer text-[10px] font-sans font-bold text-center"
                >
                  Close Panel
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
};
export default TaskManager;
