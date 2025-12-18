export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div
      className="flex items-center justify-between p-3 rounded-lg border
      hover:bg-gray-50 hover:shadow-sm transition-all duration-200"
    >
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          className="accent-blue-600 w-4 h-4"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? "line-through text-gray-400" : ""}>
          {task.title}
        </span>
      </label>
      <button onClick={() => onDelete(task.id)} className="text-red-500">
        🗑
      </button>
    </div>
  );
}
