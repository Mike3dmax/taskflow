import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

export function ProductivityChart({ tasks }) {
  const { dark } = useTheme();
  const [data, setData] = useState([]);

  useEffect(() => {
    const days = 7;
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      const completed = tasks.filter(t => t.status === 'completed' && t.createdAt === dateStr).length;
      const added = tasks.filter(t => t.createdAt === dateStr).length;
      result.push({ day: dayName, completed, added });
    }
    setData(result);
  }, [tasks]);

  if (data.length === 0) return null;

  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/50 p-5">
      <h3 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">7-Day Productivity</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#334155' : '#e2e8f0'} />
          <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: dark ? '#1e293b' : '#fff',
              border: `1px solid ${dark ? '#334155' : '#e2e8f0'}`,
              borderRadius: '12px',
              color: dark ? '#e2e8f0' : '#1e293b',
              fontSize: '12px',
            }}
          />
          <Line type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 4 }} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="added" stroke="#6366f1" strokeWidth={2} strokeDasharray="4 4" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
