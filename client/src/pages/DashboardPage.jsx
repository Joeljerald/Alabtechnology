import { useCallback, useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { Navbar } from '../components/layout/Navbar.jsx';
import { DeleteConfirmModal } from '../components/tasks/DeleteConfirmModal.jsx';
import { Pagination } from '../components/tasks/Pagination.jsx';
import { SummaryCards } from '../components/tasks/SummaryCards.jsx';
import { TaskDetailModal } from '../components/tasks/TaskDetailModal.jsx';
import { TaskFilters } from '../components/tasks/TaskFilters.jsx';
import { TaskFormModal } from '../components/tasks/TaskFormModal.jsx';
import { TaskList } from '../components/tasks/TaskList.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useDebounce } from '../hooks/useDebounce.js';
import { getApiErrorMessage } from '../services/api.js';
import { taskService } from '../services/taskService.js';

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

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmittingTask, setIsSubmittingTask] = useState(false);
  const [togglingTaskId, setTogglingTaskId] = useState(null);

  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [isDeletingTask, setIsDeletingTask] = useState(false);

  const fetchSummary = useCallback(async (signal) => {
    setIsSummaryLoading(true);
    try {
      const data = await taskService.getSummary(signal);
      setSummary(data);
    } catch (error) {
      if (error.name !== 'CanceledError' && error.code !== 'ERR_CANCELED') {
        toast.error(getApiErrorMessage(error, 'Failed to load task summary.'), {
          id: 'summary-error',
        });
      }
    } finally {
      setIsSummaryLoading(false);
    }
  }, []);

  const fetchTasks = useCallback(
    async (signal) => {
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
        setTasks(data.tasks);
        setPagination(data.pagination);
      } catch (error) {
        if (error.name !== 'CanceledError' && error.code !== 'ERR_CANCELED') {
          setTasksError(getApiErrorMessage(error, 'Could not load your tasks.'));
        }
      } finally {
        setIsTasksLoading(false);
      }
    },
    [debouncedSearch, statusFilter, priorityFilter, sortOrder, page]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchSummary(controller.signal);
    return () => controller.abort();
  }, [fetchSummary]);

  useEffect(() => {
    const controller = new AbortController();
    fetchTasks(controller.signal);
    return () => controller.abort();
  }, [fetchTasks]);

  // Global keyboard shortcuts: '/' to focus Search (keydown), 'n' for New Task (keyup so 'n' never leaks into modal input)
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
      await Promise.all([fetchTasks(), fetchSummary()]);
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
      await Promise.all([fetchTasks(), fetchSummary()]);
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

      const isLastItemOnPage = tasks.length === 1 && page > 1;
      if (isLastItemOnPage) {
        setPage((prev) => prev - 1);
        await fetchSummary();
      } else {
        await Promise.all([fetchTasks(), fetchSummary()]);
      }
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to delete task.'));
    } finally {
      setIsDeletingTask(false);
    }
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilters = Boolean(
    debouncedSearch.trim() || statusFilter || priorityFilter || sortOrder !== 'asc'
  );

  const completionPercent =
    summary.total > 0 ? Math.round((summary.completed / summary.total) * 100) : 0;
  const firstName = user?.name?.split(' ')[0] || 'there';

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Workspace Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              Welcome back, {firstName}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                My Tasks
              </h1>
              {summary.total > 0 && (
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#334155] shadow-sm">
                  <span className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-200">
                    <span
                      className="block h-full rounded-full bg-[#16A34A] transition-all duration-300"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </span>
                  <span className="tabular-nums">
                    {summary.completed}/{summary.total} done ({completionPercent}%)
                  </span>
                </div>
              )}
            </div>
            <p className="mt-1 text-sm text-[#64748B]">
              Manage your tasks and keep track of your progress.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#4338CA] hover:shadow sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            <span>New Task</span>
            <kbd
              aria-hidden="true"
              className="hidden rounded bg-indigo-500/50 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-indigo-100 sm:inline-block"
            >
              N
            </kbd>
          </button>
        </div>

        <SummaryCards
          summary={summary}
          activeStatus={statusFilter}
          onSelectStatus={handleStatusChange}
          isLoading={isSummaryLoading}
        />

        <TaskFilters
          search={searchInput}
          status={statusFilter}
          priority={priorityFilter}
          sort={sortOrder}
          viewMode={viewMode}
          summary={summary}
          totalItems={pagination.totalItems}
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
          onRetry={() => {
            fetchTasks();
            fetchSummary();
          }}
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
    </div>
  );
};
