export const TASK_STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

export const TASK_PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const STATUS_META = {
  todo: {
    label: 'To Do',
    badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/90',
    activeOptionClass: 'border-blue-600 bg-blue-50/90 text-blue-800 ring-1 ring-blue-600/20',
    dotClass: 'bg-blue-600',
  },
  in_progress: {
    label: 'In Progress',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/90',
    activeOptionClass: 'border-amber-600 bg-amber-50/90 text-amber-900 ring-1 ring-amber-500/25',
    dotClass: 'bg-amber-500',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/90',
    activeOptionClass: 'border-emerald-600 bg-emerald-50/90 text-emerald-900 ring-1 ring-emerald-500/25',
    dotClass: 'bg-emerald-600',
  },
};

export const PRIORITY_META = {
  low: {
    label: 'Low',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200/90',
    activeOptionClass: 'border-teal-600 bg-teal-50/90 text-teal-900 ring-1 ring-teal-500/25',
    dotClass: 'bg-teal-600',
  },
  medium: {
    label: 'Medium',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/90',
    activeOptionClass: 'border-amber-600 bg-amber-50/90 text-amber-900 ring-1 ring-amber-500/25',
    dotClass: 'bg-amber-500',
  },
  high: {
    label: 'High',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/90',
    activeOptionClass: 'border-rose-600 bg-rose-50/90 text-rose-800 ring-1 ring-rose-500/25',
    dotClass: 'bg-rose-600',
  },
};

export const getUserInitials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const getContextualGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};
