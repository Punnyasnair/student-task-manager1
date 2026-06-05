import { Task } from '../types';
import { useTasks } from '../context/TaskContext';
import { Pencil, Trash2, CheckCircle2, Circle, Clock, AlertTriangle } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  key?: string;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { toggleComplete, deleteTask, setEditingTask, editingTask } = useTasks();

  const isCompleted = task.status === 'Completed';
  const isEditing = editingTask?.id === task.id;

  // Formatting timestamp to human readable date/time (without bulky details)
  const formatTime = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });
  };

  // Class styles for priority badge
  const priorityColorMap = {
    Low: {
      bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/10',
      indicator: 'bg-emerald-500',
    },
    Medium: {
      bg: 'bg-amber-500/10 text-amber-400 border-amber-500/10',
      indicator: 'bg-amber-500',
    },
    High: {
      bg: 'bg-rose-500/10 text-rose-400 border-rose-500/10',
      indicator: 'bg-rose-500',
    },
  };

  const priorityStyles = priorityColorMap[task.priority] || priorityColorMap.Medium;

  return (
    <div
      className={`group relative bg-[#16161A] border rounded-2xl p-5 shadow-xs transition-all duration-200 flex flex-col justify-between ${
        isCompleted
          ? 'border-white/5 opacity-60 grayscale-[0.3] hover:opacity-80'
          : isEditing
          ? 'border-indigo-500 ring-2 ring-indigo-500/20'
          : 'border-white/5 hover:border-white/10 hover:shadow-xl hover:shadow-black/50'
      }`}
      id={`task-card-${task.id}`}
    >
      <div>
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 mb-3.5">
          {/* Priority Pill & Created At info */}
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border rounded-full text-[10px] font-bold tracking-wider uppercase ${priorityStyles.bg}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${priorityStyles.indicator}`} />
              {task.priority}
            </span>
            <span className="text-[10px] text-slate-500 font-bold flex items-center gap-1 font-mono">
              <Clock className="w-3 h-3 text-slate-600" />
              {formatTime(task.createdAt)}
            </span>
          </div>

          {/* Edit / Delete Buttons */}
          <div className="flex items-center gap-1 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-150">
            <button
              onClick={() => setEditingTask(task)}
              disabled={isCompleted}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isCompleted
                  ? 'text-slate-700 cursor-not-allowed'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
              title="Edit assignment details"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
              title="Delete task"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Task Title & Description */}
        <div className="flex items-start gap-2.5">
          {/* Circular Interactive Checkbox */}
          <button
            onClick={() => toggleComplete(task.id)}
            className="mt-1 flex-shrink-0 cursor-pointer text-left"
            id={`checkbox-toggle-${task.id}`}
          >
            {isCompleted ? (
              <CheckCircle2 className="h-5 w-5 text-indigo-400 fill-indigo-950/50" />
            ) : (
              <Circle className="h-5 w-5 text-slate-600 hover:text-indigo-400 transition-colors" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={`text-sm font-semibold tracking-tight text-white break-words ${
                isCompleted ? 'line-through text-slate-500 font-medium' : ''
              }`}
            >
              {task.name}
            </h3>
            {task.description && (
              <p
                className={`text-xs mt-1.5 leading-relaxed font-semibold break-words whitespace-pre-wrap ${
                  isCompleted ? 'text-slate-600 line-through' : 'text-slate-400'
                }`}
              >
                {task.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Toggle Quick Action Footer Button */}
      <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
        <button
          onClick={() => toggleComplete(task.id)}
          className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            isCompleted
              ? 'bg-white/5 text-slate-400 hover:bg-white/10'
              : 'border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/50'
          }`}
        >
          {isCompleted ? 'Move to Pending' : 'Mark Completed'}
        </button>
      </div>
    </div>
  );
}
