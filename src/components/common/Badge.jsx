const priorityStyles = {
  high: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  medium: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  low: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
};

const statusStyles = {
  pending: 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300',
  'in-progress': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  completed: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
};

export function Badge({ children, variant = 'priority', value, className = '' }) {
  const style = variant === 'priority' ? priorityStyles[value] : statusStyles[value];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style} ${className}`}>
      {children || (variant === 'priority' ? value.charAt(0).toUpperCase() + value.slice(1) : value.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '))}
    </span>
  );
}
