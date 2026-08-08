import Layout from "../components/layout";
import {
  Brain,
  Calendar,
  CheckCircle2,
  Clock3,
  Target,
  TrendingUp,
} from "lucide-react";

function Dashboard() {
  return (
    <Layout>
      <div className="p-8">

        <h1 className="text-4xl font-bold mb-2">
          Welcome Back 👋
        </h1>

        <p className="text-gray-400 mb-10">
          Your AI Executive Manager
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <Card
            icon={<CheckCircle2 size={28} />}
            title="Today's Tasks"
            value="12"
            color="bg-blue-600"
          />

          <Card
            icon={<Clock3 size={28} />}
            title="Focus Time"
            value="4.5 hrs"
            color="bg-green-600"
          />

          <Card
            icon={<Target size={28} />}
            title="Goals"
            value="8"
            color="bg-purple-600"
          />

          <Card
            icon={<TrendingUp size={28} />}
            title="Productivity"
            value="92%"
            color="bg-orange-600"
          />

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-10">

          <div className="xl:col-span-2 rounded-3xl bg-[#111827] p-6">

            <h2 className="text-2xl font-semibold mb-6">
              Today's Tasks
            </h2>

            <Task
              title="Complete Maven Dashboard"
              priority="High"
            />

            <Task
              title="Prepare Placement Questions"
              priority="Medium"
            />

            <Task
              title="Workout"
              priority="Low"
            />

          </div>

          <div className="rounded-3xl bg-[#111827] p-6">

            <div className="flex items-center gap-3 mb-5">

              <Brain />

              <h2 className="text-xl font-semibold">
                Maven AI
              </h2>

            </div>

            <div className="rounded-2xl bg-[#1F2937] p-4">

              <p className="text-gray-300">
                👋 Good Evening Akanksha!
              </p>

              <p className="mt-3 text-sm text-gray-400">
                You have 12 pending tasks and your productivity score today is 92%.
              </p>

            </div>

            <button className="mt-6 w-full rounded-xl bg-indigo-600 py-3 font-semibold hover:bg-indigo-500 transition">

              Ask Maven AI

            </button>

          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

          <div className="rounded-3xl bg-[#111827] p-6">

            <div className="flex items-center gap-2 mb-4">

              <Calendar />

              <h2 className="text-xl font-semibold">
                Calendar
              </h2>

            </div>

            <div className="text-gray-400">
              Calendar widget coming next...
            </div>

          </div>

          <div className="rounded-3xl bg-[#111827] p-6">

            <h2 className="text-xl font-semibold mb-4">

              Weekly Analytics

            </h2>

            <div className="h-56 flex items-center justify-center text-gray-500">

              Charts coming next...

            </div>

          </div>

        </div>

      </div>
    </Layout>
  );
}

interface CardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: string;
}

function Card({ icon, title, value, color }: CardProps) {
  return (
    <div className="bg-[#111827] rounded-3xl p-6">

      <div className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center mb-5`}>

        {icon}

      </div>

      <p className="text-gray-400">

        {title}

      </p>

      <h2 className="text-3xl font-bold mt-2">

        {value}

      </h2>

    </div>
  );
}

interface TaskProps {
  title: string;
  priority: string;
}

function Task({ title, priority }: TaskProps) {
  return (
    <div className="flex justify-between items-center bg-[#1F2937] rounded-xl p-4 mb-4">

      <span>{title}</span>

      <span className="text-indigo-400">

        {priority}

      </span>

    </div>
  );
}

export default Dashboard;