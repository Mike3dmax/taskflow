const now = new Date();
const daysFromNow = (d) => { const date = new Date(); date.setDate(date.getDate() + d); return date.toISOString().split('T')[0]; };

export const initialTasks = [
  { id: '1', title: 'Design new landing page', description: 'Create wireframes and high-fidelity mockups for the marketing site redesign.', priority: 'high', category: 'Work', dueDate: daysFromNow(2), status: 'in-progress', createdAt: daysFromNow(-5), assignedTo: 'You' },
  { id: '2', title: 'Review Q1 budget report', description: 'Go through the quarterly financials and flag any discrepancies.', priority: 'medium', category: 'Work', dueDate: daysFromNow(5), status: 'pending', createdAt: daysFromNow(-3), assignedTo: 'You' },
  { id: '3', title: 'Morning workout routine', description: '30 min cardio + strength training.', priority: 'low', category: 'Health', dueDate: daysFromNow(0), status: 'completed', createdAt: daysFromNow(-7), assignedTo: 'You' },
  { id: '4', title: 'Prepare client presentation', description: 'Slides for the Q2 strategy meeting with Acme Corp.', priority: 'high', category: 'Work', dueDate: daysFromNow(1), status: 'in-progress', createdAt: daysFromNow(-2), assignedTo: 'You' },
  { id: '5', title: 'Grocery shopping', description: 'Weekly groceries - produce, dairy, grains.', priority: 'low', category: 'Personal', dueDate: daysFromNow(3), status: 'pending', createdAt: daysFromNow(-1), assignedTo: 'You' },
  { id: '6', title: 'Read "Atomic Habits"', description: 'Finish chapters 5-8 this week.', priority: 'medium', category: 'Personal', dueDate: daysFromNow(7), status: 'pending', createdAt: daysFromNow(-4), assignedTo: 'You' },
  { id: '7', title: 'Fix login bug on staging', description: 'Users reporting 500 error on OAuth callback.', priority: 'high', category: 'Work', dueDate: daysFromNow(0), status: 'completed', createdAt: daysFromNow(-6), assignedTo: 'You' },
  { id: '8', title: 'Plan weekend hiking trip', description: 'Research trails, book permits, prepare gear list.', priority: 'low', category: 'Personal', dueDate: daysFromNow(10), status: 'pending', createdAt: daysFromNow(-2), assignedTo: 'You' },
  { id: '9', title: 'Update team documentation', description: 'API reference docs need refresh for v2 endpoints.', priority: 'medium', category: 'Work', dueDate: daysFromNow(4), status: 'pending', createdAt: daysFromNow(-3), assignedTo: 'You' },
  { id: '10', title: 'Dentist appointment', description: 'Regular checkup at 2pm.', priority: 'medium', category: 'Health', dueDate: daysFromNow(1), status: 'pending', createdAt: daysFromNow(-5), assignedTo: 'You' },
  { id: '11', title: 'Code review PR #142', description: 'Review the new authentication module changes.', priority: 'high', category: 'Work', dueDate: daysFromNow(0), status: 'in-progress', createdAt: daysFromNow(-1), assignedTo: 'You' },
  { id: '12', title: 'Write blog post', description: 'Draft "10 Productivity Tips for Remote Teams".', priority: 'low', category: 'Work', dueDate: daysFromNow(14), status: 'pending', createdAt: daysFromNow(-7), assignedTo: 'You' },
];

export const categories = [
  { id: '1', name: 'Work', color: '#6366f1', icon: 'Briefcase' },
  { id: '2', name: 'Personal', color: '#f59e0b', icon: 'User' },
  { id: '3', name: 'Health', color: '#10b981', icon: 'Heart' },
];

export const stats = { totalTasks: initialTasks.length, completed: initialTasks.filter(t => t.status === 'completed').length, pending: initialTasks.filter(t => t.status === 'pending').length, inProgress: initialTasks.filter(t => t.status === 'in-progress').length };
