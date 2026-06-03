import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { Button } from '../common/Button';
import { Input, Select } from '../common/Input';
import { useTask } from '../../context/TaskContext';
import { useNotification } from '../../context/NotificationContext';

export function TaskForm({ task, onClose }) {
  const { dispatch, categories } = useTask();
  const { success, error: showError } = useNotification();
  const isEditing = !!task;
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || 'medium',
    category: task?.category || categories[0]?.name || 'Work',
    dueDate: task?.dueDate || '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError('Title is required'); return; }
    if (!form.dueDate) { setError('Due date is required'); return; }

    if (isEditing) {
      dispatch({ type: 'UPDATE_TASK', payload: { ...task, ...form } });
      success('Task updated successfully');
    } else {
      dispatch({
        type: 'ADD_TASK',
        payload: {
          id: Date.now().toString(),
          ...form,
          status: 'pending',
          createdAt: new Date().toISOString().split('T')[0],
          assignedTo: 'You',
        },
      });
      success('Task added successfully');
    }
    onClose?.();
  };

  return (
    <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Task Title *</label>
        <input
          value={form.title}
          onChange={e => { setForm(p => ({ ...p, title: e.target.value })); setError(''); }}
          placeholder="What needs to be done?"
          className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700/50 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
        <textarea
          value={form.description}
          onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
          placeholder="Add details..."
          rows={2}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700/50 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Select
          label="Priority"
          value={form.priority}
          onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}
          options={[
            { value: 'low', label: 'Low' },
            { value: 'medium', label: 'Medium' },
            { value: 'high', label: 'High' },
          ]}
        />
        <Select
          label="Category"
          value={form.category}
          onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
          options={categories.map(c => ({ value: c.name, label: c.name }))}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Due Date *</label>
        <input
          type="date"
          value={form.dueDate}
          onChange={e => { setForm(p => ({ ...p, dueDate: e.target.value })); setError(''); }}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700/50 px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button type="submit">{isEditing ? 'Update Task' : 'Add Task'}</Button>
      </div>
    </motion.form>
  );
}
