import { useEffect, useState } from "react";
import { getTasks, addTask, toggleTask, deleteTask } from "./api";
import TaskItem from "./components/TaskItem";
import ProgressBar from "./components/ProgressBar";
import "./App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [focusMode, setFocusMode] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setTasks(await getTasks());
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const visibleTasks = focusMode ? tasks.filter((t) => !t.completed) : tasks;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          🗂 Task Board
        </h1>
        <p className="text-sm text-gray-500">
          Keep track of what matters today
        </p>

        {/* Focus Mode */}
        <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border">
          <span className="font-medium text-sm">🎯 Focus Mode</span>
          <button
            onClick={() => setFocusMode(!focusMode)}
            className={`px-4 py-1 rounded-full text-sm font-medium transition-all duration-200
            ${
              focusMode
                ? "bg-black text-white shadow hover:bg-gray-800 active:scale-95"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 active:scale-95"
            }
          `}
          >
            {focusMode ? "ON" : "OFF"}
          </button>
          {focusMode && (
            <div className="text-xs bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full inline-block">
              Focus Mode active — completed tasks hidden
            </div>
          )}
        </div>

        {/* Add Task */}
        <div className="flex gap-2">
          <input
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Add a task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition-transform text-white px-4 py-2 rounded-lg"
            onClick={async () => {
              if (!title.trim()) return;
              await addTask(title);
              setTitle("");
              loadTasks();
            }}
          >
            Add
          </button>
        </div>

        {/* Tasks */}
        <div className={`space-y-2 ${focusMode ? "opacity-95" : ""}`}>
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={async (id) => {
                await toggleTask(id);
                loadTasks();
              }}
              onDelete={async (id) => {
                await deleteTask(id);
                loadTasks();
              }}
            />
          ))}
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-2 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
