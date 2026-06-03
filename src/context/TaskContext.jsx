import { createContext, useContext, useReducer, useEffect } from 'react';
import { initialTasks, categories as initialCategories } from '../data/initialData';

const TaskContext = createContext();

function taskReducer(state, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case 'UPDATE_TASK':
      return { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t) };

    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };

    case 'SET_STATUS': {
      const { id, status } = action.payload;
      return { ...state, tasks: state.tasks.map(t => t.id === id ? { ...t, status } : t) };
    }

    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };

    case 'DELETE_CATEGORY':
      return { ...state, categories: state.categories.filter(c => c.id !== action.payload) };

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, [action.payload.key]: action.payload.value } };

    case 'RESET_FILTERS':
      return { ...state, filters: { search: '', status: '', priority: '', category: '', sortBy: 'createdAt' } };

    case 'BULK_DELETE_COMPLETED':
      return { ...state, tasks: state.tasks.filter(t => t.status !== 'completed') };

    case 'BULK_MARK_ALL_COMPLETED':
      return { ...state, tasks: state.tasks.map(t => t.status !== 'completed' ? { ...t, status: 'completed' } : t) };

    case 'LOAD_DATA':
      return { ...state, tasks: action.payload.tasks || state.tasks, categories: action.payload.categories || state.categories };

    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const saved = (() => {
    try {
      const data = localStorage.getItem('taskflow_data');
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  })();

  const [state, dispatch] = useReducer(taskReducer, {
    tasks: saved?.tasks ?? initialTasks,
    categories: saved?.categories ?? initialCategories,
    filters: { search: '', status: '', priority: '', category: '', sortBy: 'createdAt' },
  });

  useEffect(() => {
    localStorage.setItem('taskflow_data', JSON.stringify({ tasks: state.tasks, categories: state.categories }));
  }, [state.tasks, state.categories]);

  const filteredTasks = state.tasks
    .filter(t => !state.filters.search || t.title.toLowerCase().includes(state.filters.search.toLowerCase()))
    .filter(t => !state.filters.status || t.status === state.filters.status)
    .filter(t => !state.filters.priority || t.priority === state.filters.priority)
    .filter(t => !state.filters.category || t.category === state.filters.category)
    .sort((a, b) => {
      if (state.filters.sortBy === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate);
      if (state.filters.sortBy === 'priority') { const p = { high: 0, medium: 1, low: 2 }; return p[a.priority] - p[b.priority]; }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  const getStats = () => ({
    total: state.tasks.length,
    completed: state.tasks.filter(t => t.status === 'completed').length,
    inProgress: state.tasks.filter(t => t.status === 'in-progress').length,
    pending: state.tasks.filter(t => t.status === 'pending').length,
    highPriority: state.tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length,
    completionRate: state.tasks.length > 0 ? Math.round((state.tasks.filter(t => t.status === 'completed').length / state.tasks.length) * 100) : 0,
  });

  return (
    <TaskContext.Provider value={{ ...state, dispatch, filteredTasks, getStats }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTask = () => useContext(TaskContext);
