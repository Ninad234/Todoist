import { Calendar, CheckCircle, Circle, Pencil, Trash2, AlertTriangle } from 'lucide-react';

// Priority badge colors
const priorityStyles = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low: 'bg-green-100 text-green-700',
};

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const isCompleted = task.status === 'Completed';
  const isOverdue = !isCompleted && new Date(task.dueDate) < new Date();

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {/* One-click toggle complete / reopen */}
          <button onClick={() => onToggle(task)} aria-label="Toggle task status">
            {isCompleted ? (
              <CheckCircle size={22} className="mt-0.5 text-green-600" />
            ) : (
              <Circle size={22} className="mt-0.5 text-gray-400" />
            )}
          </button>

          <div>
            <h3 className={`font-medium ${isCompleted ? 'text-gray-400 line-through' : ''}`}>
              {task.title}
            </h3>
            {task.description && (
              <p className="mt-1 text-sm text-gray-500">{task.description}</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`rounded-full px-2 py-0.5 font-medium ${priorityStyles[task.priority]}`}
              >
                {task.priority}
              </span>
              <span
                className={`flex items-center gap-1 ${
                  isOverdue ? 'font-semibold text-red-600' : 'text-gray-500'
                }`}
              >
                {isOverdue && <AlertTriangle size={13} />}
                <Calendar size={13} />
                {new Date(task.dueDate).toLocaleString()}
              </span>
              <span
                className={`rounded-full px-2 py-0.5 ${
                  isCompleted
                    ? 'bg-green-100 text-green-700'
                    : isOverdue
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {isCompleted ? 'Completed' : isOverdue ? 'Overdue' : 'Pending'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="rounded p-1.5 text-indigo-600 hover:bg-indigo-50"
          >
            <Pencil size={17} />
          </button>
          <button
            onClick={() => onDelete(task)}
            aria-label="Delete task"
            className="rounded p-1.5 text-red-600 hover:bg-red-50"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
