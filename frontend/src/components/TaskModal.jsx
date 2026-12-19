import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const emptyForm = { title: '', description: '', priority: 'Medium', dueDate: '' };

// Add/Edit modal. Pass `task` to edit an existing task, or nothing to create.
const TaskModal = ({ task, onClose, onSave }) => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  // Pre-fill the form when editing; convert the stored date for datetime-local
  useEffect(() => {
    if (task) {
      const local = new Date(task.dueDate);
      const pad = (n) => String(n).padStart(2, '0');
      const dueDate = `${local.getFullYear()}-${pad(local.getMonth() + 1)}-${pad(
        local.getDate()
      )}T${pad(local.getHours())}:${pad(local.getMinutes())}`;
      setForm({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        dueDate,
      });
    } else {
      setForm(emptyForm);
    }
    setError('');
  }, [task]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.dueDate) {
      setError('Title and due date are required');
      return;
    }
    onSave({ ...form, title: form.title.trim() });
  };

  return (
    // Backdrop click closes the modal
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{task ? 'Edit Task' : 'Add Task'}</h2>
          <button onClick={onClose} aria-label="Close modal">
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {error && (
          <div className="mb-3 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Task title"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Optional details"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Priority</label>
              <select
                name="priority"
                value={form.priority}
                onChange={handleChange}
                className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Due Date</label>
              <input
                type="datetime-local"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                className="w-full rounded border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              {task ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
