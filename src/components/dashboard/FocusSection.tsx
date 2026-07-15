import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, Circle, Plus, Trash2, Flame, Activity } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { gsap } from 'gsap';

export interface Task {
  id: string;
  title: string;
  status: 'now' | 'next' | 'backlog' | 'completed';
  category: string;
}

interface FocusSectionProps {
  tasks: Task[];
  onAddTask: (title: string, status: 'now' | 'next' | 'backlog') => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export const FocusSection: React.FC<FocusSectionProps> = ({
  tasks,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) => {
  const [isFocusActive, setIsFocusActive] = useState(false);
  const [focusTimeLeft, setFocusTimeLeft] = useState(25 * 60); // 25 mins in seconds
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskStatus, setNewTaskStatus] = useState<'now' | 'next' | 'backlog'>('now');
  const timerRef = useRef<any>(null);
  
  // Animated value for GSAP count-up
  const countRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFocusActive) {
      timerRef.current = setInterval(() => {
        setFocusTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setIsFocusActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isFocusActive]);

  useEffect(() => {
    // Trigger GSAP micro-shimmer/bounce on timer text when isFocusActive changes
    if (countRef.current) {
      gsap.fromTo(countRef.current,
        { scale: 0.95, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' }
      );
    }
  }, [isFocusActive, focusTimeLeft]);

  const toggleFocusSession = () => {
    if (isFocusActive) {
      setIsFocusActive(false);
    } else {
      setIsFocusActive(true);
    }
  };

  const resetFocusSession = () => {
    setIsFocusActive(false);
    setFocusTimeLeft(25 * 60);
  };

  const handleAddTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(newTaskTitle, newTaskStatus);
    setNewTaskTitle('');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const renderTaskColumn = (status: 'now' | 'next' | 'backlog', title: string, badgeStyle: 'danger' | 'accent' | 'primary') => {
    const colTasks = tasks.filter(t => t.status === status);
    return (
      <div className="flex-1 flex flex-col min-w-[220px]">
        <div className="flex items-center justify-between mb-3 border-b border-neutral-900 pb-2">
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${
              badgeStyle === 'danger' ? 'bg-rose-400' :
              badgeStyle === 'accent' ? 'bg-sky-400' :
              'bg-neutral-500'
            }`} />
            <span className="text-xs font-semibold text-neutral-300 font-sans tracking-wide uppercase">
              {title}
            </span>
          </div>
          <Badge variant="secondary">{colTasks.length}</Badge>
        </div>

        <div className="grow space-y-2">
          {colTasks.length > 0 ? (
            colTasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center justify-between p-3 rounded-lg border border-neutral-850 bg-neutral-950/20 hover:border-neutral-800 hover:bg-neutral-950/50 transition-all duration-200"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    onClick={() => onToggleTask(task.id)}
                    className="text-neutral-500 hover:text-sky-400 transition-colors shrink-0 cursor-pointer"
                  >
                    <Circle className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-neutral-300 truncate font-sans">
                    {task.title}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] uppercase tracking-wider text-neutral-600 border border-neutral-850 px-1 py-0.5 rounded bg-neutral-900 select-none">
                    {task.category}
                  </span>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    className="text-neutral-600 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100 shrink-0 cursor-pointer"
                    title="Delete task"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="border border-dashed border-neutral-900 rounded-lg p-6 flex flex-col items-center justify-center text-center text-neutral-600 text-[11px] leading-relaxed select-none">
              No tasks in {title.toLowerCase()}
            </div>
          )}
        </div>
      </div>
    );
  };

  const percentage = ((25 * 60 - focusTimeLeft) / (25 * 60)) * 100;

  return (
    <Card className="flex flex-col gap-6 w-full">
      {/* Top row: Focus Mode Panel & Session Timer */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between border-b border-neutral-900 pb-5">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-rose-950/20 to-orange-950/20 border border-rose-900/30 flex items-center justify-center animate-glow-pulse shrink-0">
            <Flame className="w-7 h-7 text-rose-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-heading font-semibold text-neutral-100">
                AI Deep Focus Engine
              </h2>
              <Badge variant="accent">Shield On</Badge>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed mt-0.5">
              Distraction shield is actively blocking notifications. Workspace set to Deep Work.
            </p>
          </div>
        </div>

        {/* Dynamic GSAP timer block */}
        <div className="flex items-center gap-4 bg-neutral-950/60 border border-neutral-900 px-4 py-3 rounded-xl min-w-[280px]">
          <div className="relative shrink-0 flex items-center justify-center w-12 h-12">
            {/* SVG circle track */}
            <svg className="absolute w-full h-full -rotate-90">
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-neutral-800 fill-none"
                strokeWidth="3.5"
              />
              <circle
                cx="24"
                cy="24"
                r="20"
                className="stroke-rose-400 fill-none transition-all duration-300"
                strokeWidth="3.5"
                strokeDasharray={2 * Math.PI * 20}
                strokeDashoffset={2 * Math.PI * 20 * (1 - percentage / 100)}
              />
            </svg>
            <Activity className={`w-4 h-4 text-rose-400 ${isFocusActive ? 'animate-pulse' : 'opacity-40'}`} />
          </div>

          <div className="grow">
            <div ref={countRef} className="text-xl font-mono font-bold text-neutral-100 tracking-tight leading-none">
              {formatTime(focusTimeLeft)}
            </div>
            <div className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider mt-1">
              {isFocusActive ? 'FOCUS ACTIVE' : 'STANDBY'}
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant={isFocusActive ? 'outline' : 'accent'}
              size="sm"
              onClick={toggleFocusSession}
              className="w-8 h-8 rounded-lg p-0 flex items-center justify-center shrink-0 cursor-pointer"
            >
              {isFocusActive ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={resetFocusSession}
              className="text-[10px] h-8 px-2 cursor-pointer"
            >
              Reset
            </Button>
          </div>
        </div>
      </div>

      {/* Task input form */}
      <form onSubmit={handleAddTaskSubmit} className="flex flex-col sm:flex-row gap-3 bg-neutral-950/40 border border-neutral-900 p-3.5 rounded-xl">
        <input
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Initiate a new focus priority..."
          className="grow bg-transparent border-none text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none px-2 py-1.5"
        />
        <div className="flex gap-2 items-center justify-between shrink-0">
          <select
            value={newTaskStatus}
            onChange={(e) => setNewTaskStatus(e.target.value as any)}
            className="bg-neutral-900 border border-neutral-800 text-[11px] text-neutral-300 rounded px-2 py-1.5 focus:outline-none"
          >
            <option value="now">Now Priority</option>
            <option value="next">Next Queue</option>
            <option value="backlog">Backlog Shelf</option>
          </select>
          <Button type="submit" variant="primary" size="sm" className="h-8 px-3.5 text-xs bg-white text-black hover:bg-neutral-200 cursor-pointer">
            <Plus className="w-3.5 h-3.5" />
            <span>Add Task</span>
          </Button>
        </div>
      </form>

      {/* Columns: Now, Next, Backlog */}
      <div className="flex flex-col lg:flex-row gap-6">
        {renderTaskColumn('now', 'Now Prioritized', 'danger')}
        {renderTaskColumn('next', 'Next Queue', 'accent')}
        {renderTaskColumn('backlog', 'Backlog Shelf', 'primary')}
      </div>
    </Card>
  );
};
