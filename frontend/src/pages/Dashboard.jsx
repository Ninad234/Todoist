import { useEffect, useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { api } from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search & filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  // Modal state: null = closed, {} = new task, task object = edit
  const [modal, setModal] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get('/tasks');
      setTasks(res.data.tasks);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const now = new Date();

  // Summary card counts
  const stats = useMemo(() => {
    const pending = tasks.filter((t) => t.status === 'Pending');
    return {
      pending: pending.length,
      completed: tasks.filter((t) => t.status === 'Completed').length,
      overdue: pending.filter((t) => new Date(t.dueDate) < now).length,
      upcoming: pending.filter((t) => new Date(t.dueDate) >= now).length,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks]);

  // Apply search + status + priority filters to the displayed list
  const visibleTasks = useMemo(() => {
    return tasks.filter((t) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q || t.title.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q);

      const overdue = t.status === 'Pending' && new Date(t.dueDate) < now;
      const matchesStatus =
        statusFilter === 'All' ||
        (statusFilter === 'Overdue'
          ? overdue
          : statusFilter === 'Upcoming'
          ? t.status === 'Pending' && !overdue
          : t.status === statusFilter);

      const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, search, statusFilter, priorityFilter]);

  const handleSave = async (formData) => {
    try {
      if (modal && modal._id) {
        await api.put(`/tasks/${modal._id}`, { ...formData, status: modal.status });
      } else {
        await api.post('/tasks', formData);
      }
      setModal(null);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save task');
    }
  };

  const handleToggle = async (task) => {
    try {
      await api.patch(`/tasks/${task._id}/toggle`);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to toggle task');
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.delete(`/tasks/${task._id}`);
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const cards = [
    { label: 'Pending', value: stats.pending, cls: 'text-yellow-600' },
    { label: 'Completed', value: stats.completed, cls: 'text-green-600' },
    { label: 'Overdue', value: stats.overdue, cls: 'text-red-600' },
    { label: 'Upcoming', value: stats.upcoming, cls: 'text-blue-600' },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-lg bg-white p-4 text-center shadow-sm">
            <p className={`text-3xl font-bold ${c.cls}`}>{c.value}</p>
            <p className="text-sm text-gray-500">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Search & filter bar */}
      <div className="mb-6 flex flex-col gap-3 rounded-lg bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or description…"
            className="w-full rounded border py-2 pl-9 pr-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Overdue">Overdue</option>
          <option value="Upcoming">Upcoming</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button
          onClick={() => setModal({})}
          className="flex items-center justify-center gap-1 rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          <Plus size={18} /> Add Task
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
      )}

      {/* Task list */}
      {loading ? (
        <p className="py-10 text-center text-gray-500">Loading tasks…</p>
      ) : visibleTasks.length === 0 ? (
        <p className="py-10 text-center text-gray-500">
          No tasks found. Add one to get started!
        </p>
      ) : (
        <div className="space-y-3">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onToggle={handleToggle}
              onEdit={(t) => setModal(t)}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {modal && <TaskModal task={modal._id ? modal : null} onClose={() => setModal(null)} onSave={handleSave} />}
    </div>
  );
};

export default Dashboard;
