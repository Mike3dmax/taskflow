import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Trash2, Edit3, Clock, AlertCircle } from 'lucide-react';
import { Badge } from '../common/Badge';
import { useTask } from '../../context/TaskContext';
import { useNotification } from '../../context/NotificationContext';

const priorityIcons = { high: AlertCircle, medium: Clock, low: Circle };

export function TaskCard({ task, onEdit, index = 0 }) {
  const { dispatch } = useTask();
  const { success: notifySuccess, info } = useNotification();
  const PriorityIcon = priorityIcons[task.priority] || Circle;

  const toggleStatus = () => {
    const nextStatus = task.status === 'completed' ? 'pending' : task.status === 'pending' ? 'in-progress' : 'completed';
    dispatch({ type: 'SET_STATUS', payload: { id: task.id, status: nextStatus } });
    const labels = { pending: 'Pending', 'in-progress': 'In Progress', completed: 'Completed' };
    info(`Task moved to "${labels[nextStatus]}"`);
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ delay: index * 0.03, duration: 0.2 }}
      layout
      className={`group flex items-start gap-3 p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
        task.status === 'completed'
          ? 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700/30'
          : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/50 hover:border-primary-200 dark:hover:border-primary-500/30'
      }`}
    >
      <button onClick={toggleStatus} className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110" aria-label={`Mark as ${task.status === 'completed' ? 'pending' : 'completed'}`}>
        {task.status === 'completed' ? (
          <CheckCircle2 size={20} className="text-success-500" />
        ) : (
          <Circle size={20} className="text-slate-300 dark:text-slate-600 group-hover:text-primary-400 transition" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className={`text-sm font-semibold ${task.status === 'completed' ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-white'}`}>
              {task.title}
            </h4>
            {task.description && (
              <p className={`text-xs mt-0.5 line-clamp-1 ${task.status === 'completed' ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {task.description}
              </p>
            )}
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button onClick={() => onEdit(task)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-primary-500" aria-label="Edit task">
              <Edit3 size={14} />
            </button>
            <button onClick={() => { dispatch({ type: 'DELETE_TASK', payload: task.id }); notifySuccess('Task deleted'); }} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500" aria-label="Delete task">
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <Badge variant="priority" value={task.priority} />
          <Badge variant="status" value={task.status} />
          <span className="text-xs text-slate-400">{task.category}</span>
          <span className={`text-xs flex items-center gap-1 ${isOverdue ? 'text-red-500 font-medium' : 'text-slate-400'}`}>
            <PriorityIcon size={12} />
            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
