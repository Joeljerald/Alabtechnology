import { useEffect, useState } from 'react';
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
import { useDebounce } from '../hooks/useDebounce.js';
import { getApiErrorMessage } from '../services/api.js';
import { taskService } from '../services/taskService.js';

const PAGE_SIZE = 10;

export const DashboardPage = () => {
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

  const [isTasksLoading, setIsTasksLoading] = useState(true);
  const [isSummaryLoading, setIsSummaryLoading] = useState(true);
  const [tasksError, setTasksError] = useState('');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmittingTask, setIsSubmittingTask] = useState(false);

  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [isDeletingTask, setIsDeletingTask] = useState(false);

  const [summaryError, setSummaryError] = useState('');
  const [summaryRevision, setSummaryRevision] = useState(0);
  const [tasksRevision, setTasksRevision] = useState(0);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hasActiveFilters = Boolean(
    debouncedSearch.trim() || statusFilter || priorityFilter || sortOrder !== 'asc'
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#0F172A]">
              My Tasks
            </h1>
            <p className="mt-1 text-sm text-[#64748B]">
              Manage your tasks and keep track of your progress.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#4338CA] sm:w-auto"
          >
            <Plus className="h-4 w-4" />
            New Task
          </button>
        </div>

        {summaryError ? (
          <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <span>Task summary unavailable. {summaryError}</span>
            <button
              type="button"
              className="rounded-lg border border-amber-300 bg-white px-4 py-2 font-medium"
              onClick={refreshSummary}
            >
              Retry summary
            </button>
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
          totalItems={isTasksLoading || tasksError ? null : pagination.totalItems}
          onSearchChange={handleSearchChange}
          onStatusChange={handleStatusChange}
          onPriorityChange={handlePriorityChange}
          onSortChange={handleSortChange}
          onClearFilters={handleClearFilters}
        />

        <TaskList
          tasks={tasks}
          isLoading={isTasksLoading}
          error={tasksError}
          hasActiveFilters={hasActiveFilters}
          onRetry={refreshTasks}
          onClearFilters={handleClearFilters}
          onCreateTask={handleOpenCreateModal}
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
