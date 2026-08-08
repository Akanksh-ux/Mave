import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Circle,
  Plus,
  Search,
  Filter,
  CalendarDays,
  Clock3,
  MoreHorizontal,
  X,
  ChevronDown,
  Flame,
  Flag,
  LayoutGrid,
  List,
  SlidersHorizontal,
  Trash2,
  Edit3,
  Check,
} from "lucide-react";

type Priority = "Low" | "Medium" | "High";
type Status = "Todo" | "In Progress" | "Completed";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: string;
  project: string;
  completed: boolean;
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Finish Maven dashboard",
    description: "Complete the dashboard UI and responsive states.",
    priority: "High",
    status: "In Progress",
    dueDate: "Today",
    project: "Maven",
    completed: false,
  },
  {
    id: 2,
    title: "Connect authentication flow",
    description: "Review login and registration screens.",
    priority: "High",
    status: "Todo",
    dueDate: "Today",
    project: "Maven",
    completed: false,
  },
  {
    id: 3,
    title: "Update portfolio",
    description: "Add recent projects and placement achievements.",
    priority: "Medium",
    status: "Todo",
    dueDate: "Tomorrow",
    project: "Personal",
    completed: false,
  },
  {
    id: 4,
    title: "Review database schema",
    description: "Check users and tasks relationships.",
    priority: "Medium",
    status: "Completed",
    dueDate: "Yesterday",
    project: "Maven",
    completed: true,
  },
  {
    id: 5,
    title: "Prepare weekly report",
    description: "Summarize completed work for this week.",
    priority: "Low",
    status: "Todo",
    dueDate: "Friday",
    project: "Work",
    completed: false,
  },
];

const priorityStyles: Record<Priority, string> = {
  High: "bg-red-500/10 text-red-400 border-red-500/20",
  Medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

const statusStyles: Record<Status, string> = {
  Todo: "bg-white/[0.04] text-white/60",
  "In Progress": "bg-violet-500/10 text-violet-400",
  Completed: "bg-emerald-500/10 text-emerald-400",
};

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeTab, setActiveTab] = useState<"All" | Status>("All");
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "All">(
    "All"
  );
  const [view, setView] = useState<"list" | "grid">("list");
  const [showFilters, setShowFilters] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "Medium" as Priority,
    status: "Todo" as Status,
    dueDate: "Today",
    project: "Maven",
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesTab =
        activeTab === "All" || task.status === activeTab;

      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase()) ||
        task.project.toLowerCase().includes(search.toLowerCase());

      const matchesPriority =
        priorityFilter === "All" ||
        task.priority === priorityFilter;

      return matchesTab && matchesSearch && matchesPriority;
    });
  }, [tasks, activeTab, search, priorityFilter]);

  const resetForm = () => {
    setNewTask({
      title: "",
      description: "",
      priority: "Medium",
      status: "Todo",
      dueDate: "Today",
      project: "Maven",
    });
    setEditingTask(null);
  };

  const openCreateModal = () => {
    resetForm();
    setShowModal(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);

    setNewTask({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate,
      project: task.project,
    });

    setOpenMenu(null);
    setShowModal(true);
  };

  const handleSaveTask = () => {
    if (!newTask.title.trim()) return;

    if (editingTask) {
      setTasks((current) =>
        current.map((task) =>
          task.id === editingTask.id
            ? {
                ...task,
                ...newTask,
                completed: newTask.status === "Completed",
              }
            : task
        )
      );
    } else {
      const task: Task = {
        id: Date.now(),
        ...newTask,
        completed: newTask.status === "Completed",
      };

      setTasks((current) => [task, ...current]);
    }

    setShowModal(false);
    resetForm();
  };

  const toggleTask = (id: number) => {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== id) return task;

        const completed = !task.completed;

        return {
          ...task,
          completed,
          status: completed ? "Completed" : "Todo",
        };
      })
    );
  };

  const deleteTask = (id: number) => {
    setTasks((current) => current.filter((task) => task.id !== id));
    setOpenMenu(null);
  };

  return (
    <div className="min-h-screen bg-[#08080b] text-white px-4 py-6 md:px-8 lg:px-10">
      {/* HEADER */}
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-violet-400">
              <Flame size={14} />
              <span>YOUR WORKSPACE</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Tasks
            </h1>

            <p className="mt-2 max-w-xl text-sm text-white/45">
              Stay focused, keep your priorities clear, and get things done.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-black transition hover:bg-white/90 active:scale-[0.98]"
          >
            <Plus size={17} />
            New task
          </button>
        </div>

        {/* STATS */}
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard
            label="Total tasks"
            value={tasks.length}
            icon={<LayoutGrid size={16} />}
          />

          <StatCard
            label="Completed"
            value={completedCount}
            icon={<CheckCircle2 size={16} />}
          />

          <StatCard
            label="In progress"
            value={inProgressCount}
            icon={<Clock3 size={16} />}
          />

          <StatCard
            label="Completion"
            value={
              tasks.length
                ? `${Math.round((completedCount / tasks.length) * 100)}%`
                : "0%"
            }
            icon={<Flame size={16} />}
          />
        </div>

        {/* TOOLBAR */}
        <div className="mt-8 rounded-2xl border border-white/[0.07] bg-[#0d0d11] p-2">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-1 overflow-x-auto">
              {(["All", "Todo", "In Progress", "Completed"] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm transition ${
                      activeTab === tab
                        ? "bg-white text-black"
                        : "text-white/45 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* SEARCH */}
              <div className="relative min-w-0 flex-1 lg:w-64">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tasks..."
                  className="h-10 w-full rounded-xl border border-white/[0.06] bg-white/[0.03] pl-9 pr-3 text-sm text-white outline-none placeholder:text-white/25 focus:border-white/15"
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex h-10 items-center gap-2 rounded-xl border px-3 text-sm transition ${
                  showFilters
                    ? "border-white/15 bg-white/[0.08] text-white"
                    : "border-white/[0.06] bg-white/[0.03] text-white/50 hover:text-white"
                }`}
              >
                <Filter size={15} />
                <span className="hidden sm:inline">Filter</span>
              </button>

              <div className="hidden h-10 items-center rounded-xl border border-white/[0.06] bg-white/[0.03] p-1 sm:flex">
                <button
                  onClick={() => setView("list")}
                  className={`rounded-lg p-1.5 ${
                    view === "list"
                      ? "bg-white/10 text-white"
                      : "text-white/30"
                  }`}
                >
                  <List size={16} />
                </button>

                <button
                  onClick={() => setView("grid")}
                  className={`rounded-lg p-1.5 ${
                    view === "grid"
                      ? "bg-white/10 text-white"
                      : "text-white/30"
                  }`}
                >
                  <GridIcon size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* FILTER PANEL */}
          {showFilters && (
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-white/[0.06] px-2 pt-3">
              <span className="mr-1 text-xs text-white/30">
                Priority:
              </span>

              {(["All", "High", "Medium", "Low"] as const).map(
                (priority) => (
                  <button
                    key={priority}
                    onClick={() => setPriorityFilter(priority)}
                    className={`rounded-lg px-3 py-1.5 text-xs transition ${
                      priorityFilter === priority
                        ? "bg-white text-black"
                        : "bg-white/[0.04] text-white/50 hover:text-white"
                    }`}
                  >
                    {priority}
                  </button>
                )
              )}

              <button
                onClick={() => {
                  setPriorityFilter("All");
                  setSearch("");
                }}
                className="ml-auto flex items-center gap-1 text-xs text-white/30 hover:text-white"
              >
                <SlidersHorizontal size={13} />
                Reset
              </button>
            </div>
          )}
        </div>

        {/* TASK AREA */}
        <div className="mt-5">
          {filteredTasks.length === 0 ? (
            <EmptyState onAdd={openCreateModal} />
          ) : view === "list" ? (
            <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0d0d11]">
              <div className="hidden grid-cols-[1fr_150px_140px_130px_50px] gap-4 border-b border-white/[0.06] px-5 py-3 text-[11px] font-medium uppercase tracking-wider text-white/25 md:grid">
                <span>Task</span>
                <span>Project</span>
                <span>Priority</span>
                <span>Due</span>
                <span />
              </div>

              {filteredTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  menuOpen={openMenu === task.id}
                  onToggle={() => toggleTask(task.id)}
                  onEdit={() => openEditModal(task)}
                  onDelete={() => deleteTask(task.id)}
                  onMenu={() =>
                    setOpenMenu(
                      openMenu === task.id ? null : task.id
                    )
                  }
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  menuOpen={openMenu === task.id}
                  onToggle={() => toggleTask(task.id)}
                  onEdit={() => openEditModal(task)}
                  onDelete={() => deleteTask(task.id)}
                  onMenu={() =>
                    setOpenMenu(
                      openMenu === task.id ? null : task.id
                    )
                  }
                />
              ))}
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="mt-5 flex items-center justify-between px-1 text-xs text-white/25">
          <span>
            Showing {filteredTasks.length} of {tasks.length} tasks
          </span>

          <span className="hidden sm:block">
            Keep moving. One task at a time.
          </span>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4">
              <div>
                <h2 className="font-semibold">
                  {editingTask ? "Edit task" : "Create a task"}
                </h2>

                <p className="mt-1 text-xs text-white/35">
                  {editingTask
                    ? "Update the details of your task."
                    : "Add something you want to get done."}
                </p>
              </div>

              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-white/30 transition hover:bg-white/[0.06] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <label className="mb-2 block text-xs font-medium text-white/50">
                  Task title
                </label>

                <input
                  autoFocus
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      title: e.target.value,
                    })
                  }
                  placeholder="What needs to be done?"
                  className="h-11 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 text-sm outline-none placeholder:text-white/20 focus:border-violet-500/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-white/50">
                  Description
                </label>

                <textarea
                  value={newTask.description}
                  onChange={(e) =>
                    setNewTask({
                      ...newTask,
                      description: e.target.value,
                    })
                  }
                  placeholder="Add a little context..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-3 text-sm outline-none placeholder:text-white/20 focus:border-violet-500/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <SelectField
                  label="Priority"
                  value={newTask.priority}
                  options={["Low", "Medium", "High"]}
                  onChange={(value) =>
                    setNewTask({
                      ...newTask,
                      priority: value as Priority,
                    })
                  }
                />

                <SelectField
                  label="Status"
                  value={newTask.status}
                  options={["Todo", "In Progress", "Completed"]}
                  onChange={(value) =>
                    setNewTask({
                      ...newTask,
                      status: value as Status,
                    })
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <SelectField
                  label="Due date"
                  value={newTask.dueDate}
                  options={[
                    "Today",
                    "Tomorrow",
                    "Friday",
                    "Next week",
                  ]}
                  onChange={(value) =>
                    setNewTask({
                      ...newTask,
                      dueDate: value,
                    })
                  }
                />

                <SelectField
                  label="Project"
                  value={newTask.project}
                  options={["Maven", "Personal", "Work"]}
                  onChange={(value) =>
                    setNewTask({
                      ...newTask,
                      project: value,
                    })
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-white/[0.07] px-5 py-4">
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="rounded-xl px-4 py-2.5 text-sm text-white/45 transition hover:bg-white/[0.05] hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleSaveTask}
                disabled={!newTask.title.trim()}
                className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-30"
              >
                {editingTask ? "Save changes" : "Create task"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------ */
/* STAT CARD */
/* ------------------------------------------------ */

const StatCard = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
}) => {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-[#0d0d11] p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/35">{label}</span>

        <span className="text-white/25">{icon}</span>
      </div>

      <div className="mt-3 text-2xl font-semibold tracking-tight">
        {value}
      </div>
    </div>
  );
};

/* ------------------------------------------------ */
/* TASK ROW */
/* ------------------------------------------------ */

const TaskRow = ({
  task,
  menuOpen,
  onToggle,
  onEdit,
  onDelete,
  onMenu,
}: {
  task: Task;
  menuOpen: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onMenu: () => void;
}) => {
  return (
    <div
      className={`group relative grid items-center gap-4 border-b border-white/[0.05] px-5 py-4 transition last:border-b-0 md:grid-cols-[1fr_150px_140px_130px_50px] ${
        task.completed
          ? "opacity-55"
          : "hover:bg-white/[0.025]"
      }`}
    >
      {/* TASK */}
      <div className="flex min-w-0 items-start gap-3">
        <button
          onClick={onToggle}
          className="mt-0.5 shrink-0 text-white/25 transition hover:text-emerald-400"
        >
          {task.completed ? (
            <CheckCircle2
              size={19}
              className="text-emerald-400"
            />
          ) : (
            <Circle size={19} />
          )}
        </button>

        <div className="min-w-0">
          <h3
            className={`truncate text-sm font-medium ${
              task.completed
                ? "text-white/40 line-through"
                : "text-white"
            }`}
          >
            {task.title}
          </h3>

          <p className="mt-1 truncate text-xs text-white/30">
            {task.description}
          </p>

          <div className="mt-2 flex items-center gap-2 md:hidden">
            <Badge
              text={task.priority}
              className={priorityStyles[task.priority]}
            />

            <Badge
              text={task.status}
              className={statusStyles[task.status]}
            />
          </div>
        </div>
      </div>

      {/* PROJECT */}
      <div className="hidden md:block">
        <span className="inline-flex items-center rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-xs text-white/45">
          {task.project}
        </span>
      </div>

      {/* PRIORITY */}
      <div className="hidden md:block">
        <Badge
          text={task.priority}
          className={priorityStyles[task.priority]}
        />
      </div>

      {/* DUE */}
      <div className="hidden items-center gap-2 text-xs text-white/40 md:flex">
        <CalendarDays size={14} />
        {task.dueDate}
      </div>

      {/* MENU */}
      <div className="relative ml-auto">
        <button
          onClick={onMenu}
          className="rounded-lg p-2 text-white/25 transition hover:bg-white/[0.06] hover:text-white"
        >
          <MoreHorizontal size={17} />
        </button>

        {menuOpen && (
          <TaskMenu
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------ */
/* TASK CARD */
/* ------------------------------------------------ */

const TaskCard = ({
  task,
  menuOpen,
  onToggle,
  onEdit,
  onDelete,
  onMenu,
}: {
  task: Task;
  menuOpen: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onMenu: () => void;
}) => {
  return (
    <div
      className={`relative rounded-2xl border border-white/[0.07] bg-[#0d0d11] p-5 transition hover:border-white/[0.12] ${
        task.completed ? "opacity-55" : ""
      }`}
    >
      <div className="flex items-start justify-between">
        <button
          onClick={onToggle}
          className="text-white/25 hover:text-emerald-400"
        >
          {task.completed ? (
            <CheckCircle2
              size={19}
              className="text-emerald-400"
            />
          ) : (
            <Circle size={19} />
          )}
        </button>

        <div className="relative">
          <button
            onClick={onMenu}
            className="rounded-lg p-1.5 text-white/25 hover:bg-white/[0.06] hover:text-white"
          >
            <MoreHorizontal size={17} />
          </button>

          {menuOpen && (
            <TaskMenu
              onEdit={onEdit}
              onDelete={onDelete}
            />
          )}
        </div>
      </div>

      <h3
        className={`mt-5 text-sm font-medium ${
          task.completed
            ? "text-white/40 line-through"
            : "text-white"
        }`}
      >
        {task.title}
      </h3>

      <p className="mt-2 min-h-[40px] text-xs leading-5 text-white/30">
        {task.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Badge
          text={task.priority}
          className={priorityStyles[task.priority]}
        />

        <Badge
          text={task.status}
          className={statusStyles[task.status]}
        />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
        <div className="flex items-center gap-2 text-xs text-white/30">
          <CalendarDays size={13} />
          {task.dueDate}
        </div>

        <span className="text-xs text-white/25">
          {task.project}
        </span>
      </div>
    </div>
  );
};

/* ------------------------------------------------ */
/* BADGE */
/* ------------------------------------------------ */

const Badge = ({
  text,
  className,
}: {
  text: string;
  className: string;
}) => {
  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[11px] font-medium ${className}`}
    >
      {text}
    </span>
  );
};

/* ------------------------------------------------ */
/* TASK MENU */
/* ------------------------------------------------ */

const TaskMenu = ({
  onEdit,
  onDelete,
}: {
  onEdit: () => void;
  onDelete: () => void;
}) => {
  return (
    <div className="absolute right-0 top-10 z-30 w-36 overflow-hidden rounded-xl border border-white/[0.08] bg-[#151519] p-1 shadow-2xl">
      <button
        onClick={onEdit}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-white/60 transition hover:bg-white/[0.06] hover:text-white"
      >
        <Edit3 size={14} />
        Edit
      </button>

      <button
        onClick={onDelete}
        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs text-red-400 transition hover:bg-red-500/10"
      >
        <Trash2 size={14} />
        Delete
      </button>
    </div>
  );
};

/* ------------------------------------------------ */
/* SELECT FIELD */
/* ------------------------------------------------ */

const SelectField = ({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) => {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-white/50">
        {label}
      </label>

      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 pr-9 text-sm text-white outline-none focus:border-violet-500/40"
        >
          {options.map((option) => (
            <option
              key={option}
              value={option}
              className="bg-[#151519]"
            >
              {option}
            </option>
          ))}
        </select>

        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/30"
        />
      </div>
    </div>
  );
};

/* ------------------------------------------------ */
/* EMPTY STATE */
/* ------------------------------------------------ */

const EmptyState = ({ onAdd }: { onAdd: () => void }) => {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] bg-[#0d0d11] px-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05]">
        <Check size={20} className="text-white/30" />
      </div>

      <h3 className="mt-4 text-sm font-medium">
        No tasks found
      </h3>

      <p className="mt-2 max-w-sm text-xs leading-5 text-white/30">
        Nothing matches your current filters. Create a new task
        or change your search.
      </p>

      <button
        onClick={onAdd}
        className="mt-5 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-black transition hover:bg-white/90"
      >
        <Plus size={14} />
        Create task
      </button>
    </div>
  );
};

/* ------------------------------------------------ */
/* GRID ICON */
/* ------------------------------------------------ */

const GridIcon = ({ size }: { size: number }) => {
  return (
    <div
      className="grid grid-cols-2 gap-[2px]"
      style={{
        width: size,
        height: size,
      }}
    >
      <span className="rounded-[1px] bg-current" />
      <span className="rounded-[1px] bg-current" />
      <span className="rounded-[1px] bg-current" />
      <span className="rounded-[1px] bg-current" />
    </div>
  );
};

export default TaskManager;