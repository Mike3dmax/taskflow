import { useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';
import { useTask } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { StatsCard } from '../components/dashboard/StatsCard';
import { DistributionChart } from '../components/dashboard/DistributionChart';
import { ProductivityChart } from '../components/dashboard/ProductivityChart';
import { BarChart3, TrendingUp, Calendar, Target } from 'lucide-react';

export default function AnalyticsPage() {
  const { tasks, getStats } = useTask();
  const { user } = useAuth();
  if (user.role !== 'admin') return <Navigate to="/dashboard" replace />;

  const { dark } = useTheme();
  const stats = getStats();

  const priorityData = useMemo(() => {
    const groups = { high: tasks.filter(t => t.priority === 'high').length, medium: tasks.filter(t => t.priority === 'medium').length, low: tasks.filter(t => t.priority === 'low').length };
    return Object.entries(groups).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }));
  }, [tasks]);

  const statusData = useMemo(() => {
    const groups = { pending: tasks.filter(t => t.status === 'pending').length, 'in-progress': tasks.filter(t => t.status === 'in-progress').length, completed: tasks.filter(t => t.status === 'completed').length };
    return Object.entries(groups).map(([name, value]) => ({ name: name === 'in-progress' ? 'In Progress' : name.charAt(0).toUpperCase() + name.slice(1), value }));
  }, [tasks]);

  const completionTrend = useMemo(() => {
    const days = 14;
    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const completed = tasks.filter(t => t.status === 'completed' && t.createdAt === dateStr).length;
      data.push({ day: dayName, completed, added: tasks.filter(t => t.createdAt === dateStr).length });
    }
    return data;
  }, [tasks]);

  const avgCompletionTime = useMemo(() => {
    const completed = tasks.filter(t => t.status === 'completed');
    if (completed.length === 0) return 0;
    return completed.reduce((sum, t) => {
      const created = new Date(t.createdAt).getTime();
      const due = new Date(t.dueDate).getTime();
      return sum + Math.max(0, due - created);
    }, 0) / completed.length / (1000 * 60 * 60 * 24);
  }, [tasks]);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Analytics</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Deep insights into your productivity patterns</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="Total Tasks" value={stats.total} subtitle="All time" icon={BarChart3} />
        <StatsCard title="Completion Rate" value={`${stats.completionRate}%`} subtitle="Overall progress" icon={TrendingUp} />
        <StatsCard title="Avg Completion" value={avgCompletionTime < 1 ? '<1 day' : `${Math.round(avgCompletionTime)} days`} subtitle="Created to due" icon={Calendar} />
        <StatsCard title="Active Tasks" value={stats.inProgress + stats.pending} subtitle="Still in progress" icon={Target} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <ProductivityChart tasks={tasks} />
        <DistributionChart tasks={tasks} groupBy="category" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Priority Distribution Bar Chart */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Tasks by Priority</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#334155' : '#e2e8f0'} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: dark ? '#1e293b' : '#fff', border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`, borderRadius: '12px', color: dark ? '#e2e8f0' : '#1e293b', fontSize: '12px' }} />
              <Bar dataKey="value" name="Tasks" radius={[6, 6, 0, 0]}>
                {priorityData.map((_, i) => (
                  <Cell key={`cell-${i}`} fill={['#ef4444', '#f59e0b', '#10b981'][i] || '#6366f1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Tasks by Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#334155' : '#e2e8f0'} />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: dark ? '#1e293b' : '#fff', border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`, borderRadius: '12px', color: dark ? '#e2e8f0' : '#1e293b', fontSize: '12px' }} />
              <Bar dataKey="value" name="Tasks" radius={[6, 6, 0, 0]}>
                {statusData.map((_, i) => (
                  <Cell key={`cell-${i}`} fill={['#f59e0b', '#6366f1', '#10b981'][i] || '#6366f1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 14-Day Trend */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-5">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">14-Day Trend</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={completionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#334155' : '#e2e8f0'} />
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} interval={1} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: dark ? '#1e293b' : '#fff', border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`, borderRadius: '12px', color: dark ? '#e2e8f0' : '#1e293b', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '11px', color: dark ? '#94a3b8' : '#64748b' }} />
              <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="added" name="Added" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
