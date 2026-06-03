import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ListTodo, CheckCircle2, AlertTriangle, TrendingUp, Plus } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import { StatsCard } from '../components/dashboard/StatsCard';
import { ProductivityChart } from '../components/dashboard/ProductivityChart';
import { DistributionChart } from '../components/dashboard/DistributionChart';
import { TaskCard } from '../components/tasks/TaskCard';
import { TaskForm } from '../components/tasks/TaskForm';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import confetti from 'canvas-confetti';

export default function Dashboard() {
  const { tasks, getStats, dispatch } = useTask();
  const stats = getStats();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [celebrated, setCelebrated] = useState(false);

  const recentTasks = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

  useEffect(() => {
    if (stats.completed === stats.total && stats.total > 0 && !celebrated) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#6366f1', '#10b981', '#f59e0b'] });
      setCelebrated(true);
    }
    if (stats.completed < stats.total) setCelebrated(false);
  }, [stats.completed, stats.total, celebrated]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Here&apos;s your productivity overview</p>
        </div>
        <Button icon={Plus} onClick={() => { setEditingTask(null); setShowForm(true); }}>New Task</Button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Tasks" value={stats.total} subtitle={`${stats.inProgress} in progress`} icon={ListTodo} index={0} />
        <StatsCard title="Completed Today" value={stats.completed} subtitle={`${stats.pending} remaining`} icon={CheckCircle2} index={1} />
        <StatsCard title="High Priority" value={stats.highPriority} subtitle="Needs attention" icon={AlertTriangle} index={2} />
        <StatsCard title="Completion Rate" value={`${stats.completionRate}%`} subtitle="Overall progress" icon={TrendingUp} index={3} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <ProductivityChart tasks={tasks} />
        <DistributionChart tasks={tasks} groupBy="category" />
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-5">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Recent Activity</h3>
        <div className="space-y-2">
          <AnimatePresence>
            {recentTasks.length === 0 ? (
              <div className="text-center py-10">
                <ListTodo size={40} className="mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                <p className="text-sm text-slate-400">No tasks yet. Create your first task to get started!</p>
              </div>
            ) : (
              recentTasks.map((task, i) => (
                <TaskCard key={task.id} task={task} onEdit={(t) => { setEditingTask(t); setShowForm(true); }} index={i} />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditingTask(null); }} title={editingTask ? 'Edit Task' : 'New Task'}>
        <TaskForm task={editingTask} onClose={() => { setShowForm(false); setEditingTask(null); }} />
      </Modal>
    </div>
  );
}
