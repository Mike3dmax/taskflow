import { motion } from 'framer-motion';

const bgMap = {
  'Total Tasks': 'from-primary-500/10 to-primary-600/5 border-primary-200/50 dark:border-primary-500/20',
  'Completed Today': 'from-success-500/10 to-success-600/5 border-success-200/50 dark:border-success-500/20',
  'High Priority': 'from-red-500/10 to-red-600/5 border-red-200/50 dark:border-red-500/20',
  'Completion Rate': 'from-amber-500/10 to-amber-600/5 border-amber-200/50 dark:border-amber-500/20',
};

const iconBgMap = { 'Total Tasks': 'bg-primary-500/10 text-primary-600', 'Completed Today': 'bg-success-500/10 text-success-600', 'High Priority': 'bg-red-500/10 text-red-600', 'Completion Rate': 'bg-amber-500/10 text-amber-600' };

export function StatsCard({ title, value, subtitle, icon: Icon, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`relative overflow-hidden rounded-2xl border bg-white dark:bg-slate-800/50 dark:border-slate-700/50 p-5 ${bgMap[title] || ''}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{value}</p>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl ${iconBgMap[title] || 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}>
            <Icon size={22} />
          </div>
        )}
      </div>
    </motion.div>
  );
}
