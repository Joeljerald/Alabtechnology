import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Plus, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { Navbar } from '../components/layout/Navbar.jsx';
import { DeleteConfirmModal } from '../components/tasks/DeleteConfirmModal.jsx';
import { Pagination } from '../components/tasks/Pagination.jsx';
import { SummaryCards } from '../components/tasks/SummaryCards.jsx';
import { TaskDetailModal } from '../components/tasks/TaskDetailModal.jsx';
import { TaskFilters } from '../components/tasks/TaskFilters.jsx';
import { TaskFormModal } from '../components/tasks/TaskFormModal.jsx';
import { TaskList } from '../components/tasks/TaskList.jsx';
import { Button } from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { getApiErrorMessage } from '../services/api.js';
import { taskService } from '../services/taskService.js';
import { getContextualGreeting } from '../utils/taskConstants.js';

const PAGE_SIZE = 10;

export const DashboardPage = () => {
  const { user } = useAuth();
  const searchInputRef = useRef(null);

  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: PAGE_SIZE,
    totalItems: 0,
    totalPages: 0,
  });
  const [summary, setSummary] = useState({
    total: 0,
    todo: 0,
    inProgress: 0,
    completed: 0,
  });

  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 350);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('table');

  const [isTasksLoading, setIsTasksLoading] = useState(true);
  const [isSummaryLoading, setIsSummaryLoading] = useState(true);
  const [tasksError, setTasksError] = useState('');
  const [summaryError, setSummaryError] = useState('');
  const [summaryRevision, setSummaryRevision] = useState(0);
  const [tasksRevision, setTasksRevision] = useState(0);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmittingTask, setIsSubmittingTask] = useState(false);
  const [togglingTaskId, setTogglingTaskId] = useState(null);

  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [isDeletingTask, setIsDeletingTask] = useState(false);
  const [showMobileFab, setShowMobileFab] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowMobileFab(window.scrollY > 220);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const refreshSummary = () => setSummaryRevision((value) => value + 1);
  const refreshTasks = () => setTasksRevision((value) => value + 1);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const loadSummary = async () => {
      setIsSummaryLoading(true);
      setSummaryError('');
      try {
        const data = await taskService.getSummary(signal);
        if (!signal.aborted) setSummary(data);
      } catch (error) {
        if (!signal.aborted) {
          setSummaryError(getApiErrorMessage(error, 'Could not load your task summary.'));
        }
      } finally {
        if (!signal.aborted) setIsSummaryLoading(false);
      }
    };

    loadSummary();
    return () => controller.abort();
  }, [summaryRevision]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const loadTasks = async () => {
      setIsTasksLoading(true);
      setTasksError('');
      try {
        const data = await taskService.getTasks(
          {
            search: debouncedSearch.trim(),
            status: statusFilter,
            priority: priorityFilter,
            sort: sortOrder,
            page,
            limit: PAGE_SIZE,
          },
          signal
        );
        if (signal.aborted) return;
        // Editing a task can remove the final match on a filtered page.
        if (page > 1 && data.tasks.length === 0) {
          setPage(Math.max(1, data.pagination.totalPages));
          return;
        }
        setTasks(data.tasks);
        setPagination(data.pagination);
      } catch (error) {
        if (!signal.aborted) {
          setTasksError(getApiErrorMessage(error, 'Could not load your tasks.'));
        }
      } finally {
        if (!signal.aborted) setIsTasksLoading(false);
      }
    };

    loadTasks();
    return () => controller.abort();
  }, [debouncedSearch, statusFilter, priorityFilter, sortOrder, page, tasksRevision]);

  // Global keyboard shortcuts: '/' focuses Search, 'n' opens New Task modal
  useEffect(() => {
    const isTypingTarget = (target) => {
      const tag = target.tagName;
      return (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target.isContentEditable
      );
    };

    const handleKeyDown = (event) => {
      if (isTypingTarget(event.target) || isFormOpen || viewingTask || deletingTask) return;

      if (event.key === '/' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    const handleKeyUp = (event) => {
      if (isTypingTarget(event.target) || isFormOpen || viewingTask || deletingTask) return;

      if (event.key.toLowerCase() === 'n' && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        setEditingTask(null);
        setIsFormOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, [isFormOpen, viewingTask, deletingTask]);

  const handleSearchChange = (value) => {
    setSearchInput(value);
    setPage(1);
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handlePriorityChange = (value) => {
    setPriorityFilter(value);
    setPage(1);
  };

  const handleSortChange = (value) => {
    setSortOrder(value);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setStatusFilter('');
    setPriorityFilter('');
    setSortOrder('asc');
    setPage(1);
  };

  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleToggleComplete = async (task) => {
    if (togglingTaskId) return;
    const nextStatus = task.status === 'completed' ? 'todo' : 'completed';
    setTogglingTaskId(task._id);

    try {
      await taskService.updateTask(task._id, { status: nextStatus });
      toast.success(
        nextStatus === 'completed' ? 'Task marked completed' : 'Task moved to To Do'
      );
      refreshTasks();
      refreshSummary();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to update task status.'));
    } finally {
      setTogglingTaskId(null);
    }
  };

  const handleFormSubmit = async (payload) => {
    setIsSubmittingTask(true);
    try {
      if (editingTask) {
        await taskService.updateTask(editingTask._id, payload);
        toast.success('Task updated successfully');
      } else {
        await taskService.createTask(payload);
        toast.success('Task created successfully');
      }
      setIsFormOpen(false);
      setEditingTask(null);
      refreshTasks();
      refreshSummary();
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          editingTask ? 'Failed to update task.' : 'Failed to create task.'
        )
      );
    } finally {
      setIsSubmittingTask(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask || isDeletingTask) return;
    setIsDeletingTask(true);

    try {
      await taskService.deleteTask(deletingTask._id);
      toast.success('Task deleted');
      setDeletingTask(null);

      if (tasks.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        refreshTasks();
      }
      refreshSummary();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to delete task.'));
    } finally {
      setIsDeletingTask(false);
    }
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const hasActiveFilters = Boolean(
    debouncedSearch.trim() || statusFilter || priorityFilter || sortOrder !== 'asc'
  );

  const completionPercent =
    summary.total > 0 ? Math.round((summary.completed / summary.total) * 100) : 0;
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="min-h-screen bg-[#F7F8FC]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] space-y-5 px-4 pt-6 pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:space-y-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Workspace Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#4F46E5]">
              {getContextualGreeting()}, {firstName}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h1 className="font-display text-[clamp(1.65rem,2.4vw,2.15rem)] font-extrabold leading-tight tracking-[-0.03em] text-[#101828]">
                My Tasks
              </h1>
              {!isSummaryLoading && !summaryError && summary.total > 0 && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E7EC] bg-white px-3 py-1 text-xs font-semibold text-[#475467] shadow-tv-xs">
                  <span className="h-1.5 w-12 overflow-hidden rounded-full bg-[#E4E7EC]">
                    <span
                      className="block h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </span>
                  <span className="tabular-nums">
                    {summary.completed}/{summary.total} done ({completionPercent}%)
                  </span>
                </div>
              )}
            </div>
            <p className="mt-1 text-[14px] text-[#475467]">
              Prioritize deadlines, update status, and keep your work moving.
            </p>
          </div>

          <Button
            onClick={handleOpenCreateModal}
            className="w-full sm:w-auto"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Task</span>
            <kbd
              aria-hidden="true"
              className="hidden rounded bg-white/15 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-indigo-100 sm:inline-block"
            >
              N
            </kbd>
          </Button>
        </div>

        {/* Summary Overview or Clean Error Recovery */}
        {summaryError ? (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-sm text-amber-950 shadow-tv-xs"
          >
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <span className="font-medium">Task summary unavailable. {summaryError}</span>
            </div>
            <Button variant="secondary" size="sm" onClick={refreshSummary}>
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry summary</span>
            </Button>
          </div>
        ) : (
          <SummaryCards
            summary={summary}
            activeStatus={statusFilter}
            onSelectStatus={handleStatusChange}
            isLoading={isSummaryLoading}
          />
        )}

        <TaskFilters
          search={searchInput}
          status={statusFilter}
          priority={priorityFilter}
          sort={sortOrder}
          viewMode={viewMode}
          totalItems={isTasksLoading || tasksError ? null : pagination.totalItems}
          searchInputRef={searchInputRef}
          onSearchChange={handleSearchChange}
          onStatusChange={handleStatusChange}
          onPriorityChange={handlePriorityChange}
          onSortChange={handleSortChange}
          onViewModeChange={setViewMode}
          onClearFilters={handleClearFilters}
        />

        <TaskList
          tasks={tasks}
          viewMode={viewMode}
          isLoading={isTasksLoading}
          error={tasksError}
          togglingTaskId={togglingTaskId}
          hasActiveFilters={hasActiveFilters}
          onRetry={refreshTasks}
          onClearFilters={handleClearFilters}
          onCreateTask={handleOpenCreateModal}
          onToggleComplete={handleToggleComplete}
          onViewTask={(task) => setViewingTask(task)}
          onEditTask={handleOpenEditModal}
          onDeleteTask={(task) => setDeletingTask(task)}
        />

        {!isTasksLoading && !tasksError && tasks.length > 0 && (
          <Pagination
            page={pagination.page}
            limit={pagination.limit}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalItems}
            onPageChange={handlePageChange}
          />
        )}
      </main>

      <TaskFormModal
        isOpen={isFormOpen}
        task={editingTask}
        isSubmitting={isSubmittingTask}
        onClose={() => {
          if (!isSubmittingTask) {
            setIsFormOpen(false);
            setEditingTask(null);
          }
        }}
        onSubmit={handleFormSubmit}
      />

      <TaskDetailModal
        task={viewingTask}
        onClose={() => setViewingTask(null)}
        onEdit={handleOpenEditModal}
        onDelete={(task) => setDeletingTask(task)}
      />

      <DeleteConfirmModal
        task={deletingTask}
        isDeleting={isDeletingTask}
        onCancel={() => {
          if (!isDeletingTask) {
            setDeletingTask(null);
          }
        }}
        onConfirm={handleConfirmDelete}
      />

      {/* Mobile Quick-Create Floating Action Button (appears after scrolling past top CTA) */}
      {showMobileFab && (
        <button
          type="button"
          onClick={handleOpenCreateModal}
          aria-label="Create new task"
          className="tv-modal-enter fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#4F46E5] to-[#4338CA] text-white shadow-[0_10px_24px_-4px_rgba(79,70,229,0.55)] transition-transform duration-150 hover:scale-105 active:scale-95 sm:hidden"
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
