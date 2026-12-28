const CALENDAR_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

export const extractCalendarDate = (value) => {
  if (!value) return '';
  const str = String(value).trim();
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(str);
  return match ? match[1] : '';
};

export const getTodayCalendarDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const isValidCalendarDate = (value) => {
  const match = CALENDAR_DATE_REGEX.exec(String(value || '').trim());
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};

export const isTaskOverdue = (dueDate, status) => {
  if (status === 'completed') return false;
  const ymd = extractCalendarDate(dueDate);
  if (!ymd) return false;
  return ymd < getTodayCalendarDate();
};

export const formatDisplayDate = (value) => {
  const ymd = extractCalendarDate(value);
  if (!ymd) return '—';

  const [year, month, day] = ymd.split('-').map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utcDate);
};

export const getRelativeDueLabel = (value, status) => {
  if (status === 'completed') return null;
  const ymd = extractCalendarDate(value);
  if (!ymd) return null;

  const todayYmd = getTodayCalendarDate();
  const [y1, m1, d1] = ymd.split('-').map(Number);
  const [y2, m2, d2] = todayYmd.split('-').map(Number);

  const dueUtc = Date.UTC(y1, m1 - 1, d1);
  const todayUtc = Date.UTC(y2, m2 - 1, d2);
  const diffDays = Math.round((dueUtc - todayUtc) / 86400000);

  if (diffDays === 0) return { text: 'Due today', tone: 'today' };
  if (diffDays === 1) return { text: 'Tomorrow', tone: 'soon' };
  if (diffDays < 0) return { text: `${Math.abs(diffDays)}d overdue`, tone: 'overdue' };
  if (diffDays <= 7) return { text: `In ${diffDays}d`, tone: 'soon' };
  return null;
};
