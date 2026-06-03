import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export function DistributionChart({ tasks, groupBy = 'category' }) {
  const { dark } = useTheme();
  const [data, setData] = useState([]);

  useEffect(() => {
    const groups = {};
    tasks.forEach(t => {
      const key = groupBy === 'category' ? t.category : t.priority;
      groups[key] = (groups[key] || 0) + 1;
    });
    setData(Object.entries(groups).map(([name, value]) => ({ name, value })));
  }, [tasks, groupBy]);

  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-5">
      <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">Tasks by {groupBy === 'category' ? 'Category' : 'Priority'}</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: dark ? '#1e293b' : '#fff',
              border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`,
              borderRadius: '12px',
              color: dark ? '#e2e8f0' : '#1e293b',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '11px', color: dark ? '#94a3b8' : '#64748b' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
