import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CheckCheck, Trash2 } from 'lucide-react';
import { useTask } from '../context/TaskContext';
import { useNotification } from '../context/NotificationContext';
import { TaskCard } from '../components/tasks/TaskCard';
import { TaskForm } from '../components/tasks/TaskForm';
import { FilterBar } from '../components/tasks/FilterBar';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';

export default function TasksPage() {
  const { filteredTasks, tasks, dispatch, getStats } = useTask();
  const stats = getStats();
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const { success } = useNotification();

  const hasCompletedTasks = tasks.some(t => t.status === 'completed');

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Tasks</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{filteredTasks.length} of {tasks.length} tasks • {stats.completed} completed</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="success" icon={CheckCheck} onClick={() => { dispatch({ type: 'BULK_MARK_ALL_COMPLETED' }); success('All tasks marked as completed'); }} disabled={stats.completed === tasks.length}>
            Complete All
          </Button>
          {hasCompletedTasks && (
            <Button variant="danger" icon={Trash2} onClick={() => { dispatch({ type: 'BULK_DELETE_COMPLETED' }); success('Completed tasks cleared'); }}>
              Clear Done
            </Button>
          )}
          <Button icon={Plus} onClick={() => { setEditingTask(null); setShowForm(true); }}>Add Task</Button>
        </div>
      </div>

      <div className="mb-6">
        <FilterBar />
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                <Trash2 size={28} className="text-slate-400" />
              </div>
              <p className="text-slate-500 dark:text-slate-400 font-medium">No tasks found</p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Try adjusting your filters or create a new task.</p>
              <div className="mt-4">
                <Button icon={Plus} onClick={() => { setEditingTask(null); setShowForm(true); }}>Create Task</Button>
              </div>
            </motion.div>
          ) : (
            filteredTasks.map((task, i) =>
              <TaskCard key={task.id} task={task} onEdit={(t) => { setEditingTask(t); setShowForm(true); }} index={i} />
            )
          )}
        </AnimatePresence>
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setEditingTask(null); }} title={editingTask ? 'Edit Task' : 'New Task'} size="lg">
        <TaskForm task={editingTask} onClose={() => { setShowForm(false); setEditingTask(null); }} />
      </Modal>
    </div>
  );
}
