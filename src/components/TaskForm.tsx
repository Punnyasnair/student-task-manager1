import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { Priority } from '../types';
import { PlusCircle, Save, X, CalendarCheck2 } from 'lucide-react';

export default function TaskForm() {
  const { addTask, editingTask, updateTask, setEditingTask } = useTasks();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');
  
  const [errors, setErrors] = useState<{ name?: string }>({});

  // Sync state when entering edit mode of a task
  useEffect(() => {
    if (editingTask) {
      setName(editingTask.name);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
      setErrors({});
    } else {
      setName('');
      setDescription('');
      setPriority('Medium');
      setErrors({});
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple robust validation
    if (!name.trim()) {
      setErrors({ name: 'Task title or assignment name is required' });
      return;
    }

    if (editingTask) {
      updateTask(editingTask.id, {
        name: name.trim(),
        description: description.trim(),
        priority,
      });
    } else {
      addTask(name, description, priority);
    }

    // Reset Form
    setName('');
    setDescription('');
    setPriority('Medium');
    setErrors({});
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const priorityOptions: { value: Priority; label: string; activeClass: string; inactiveClass: string }[] = [
    {
      value: 'Low',
      label: 'Low Priority',
      activeClass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 ring-2 ring-emerald-500/5',
      inactiveClass: 'hover:bg-white/5 text-slate-400 border-white/5 hover:text-slate-200 bg-[#16161A]',
    },
    {
      value: 'Medium',
      label: 'Medium Priority',
      activeClass: 'bg-amber-500/10 text-amber-400 border-amber-500/20 ring-2 ring-amber-500/5',
      inactiveClass: 'hover:bg-white/5 text-slate-400 border-white/5 hover:text-slate-200 bg-[#16161A]',
    },
    {
      value: 'High',
      label: 'High Priority',
      activeClass: 'bg-rose-500/10 text-rose-400 border-rose-500/20 ring-2 ring-rose-500/5',
      inactiveClass: 'hover:bg-white/5 text-slate-400 border-white/5 hover:text-slate-200 bg-[#16161A]',
    },
  ];

  return (
    <div className="bg-[#0F0F12] rounded-2xl border border-white/5 p-5 md:p-6 mb-8 shadow-lg" id="task-form-container">
      <div className="flex items-center gap-2 mb-4">
        <CalendarCheck2 className="h-5 w-5 text-indigo-400" />
        <h2 className="text-lg font-bold text-white font-display">
          {editingTask ? 'Edit Task' : 'Add Academic Task'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" id="student-task-form">
        {/* Name input */}
        <div>
          <label htmlFor="task-name" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Task / Assignment Title <span className="text-rose-500">*</span>
          </label>
          <input
            id="task-name"
            type="text"
            className={`w-full px-4 py-2.5 bg-[#16161A] border rounded-xl text-white placeholder-slate-600 focus:bg-[#1E1E24] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-medium ${
              errors.name ? 'border-rose-500/50 focus:ring-rose-500/10' : 'border-white/5'
            }`}
            placeholder="e.g. Finish chemistry lab report, Study for midterms"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({});
            }}
          />
          {errors.name && (
            <p className="text-xs font-medium text-rose-400 mt-1.5 flex items-center gap-1">
              <span className="inline-block w-1 h-1 rounded-full bg-rose-400" /> {errors.name}
            </p>
          )}
        </div>

        {/* Description input */}
        <div>
          <label htmlFor="task-desc" className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Description / Checklist Tasks
          </label>
          <textarea
            id="task-desc"
            className="w-full px-4 py-2.5 bg-[#16161A] border border-white/5 rounded-xl text-white placeholder-slate-600 focus:bg-[#1E1E24] focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-sm font-medium h-24 resize-none"
            placeholder="Details about sections, links, references or textbook pages..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {/* Priority layout */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Set Priority
            </label>
            <div className="grid grid-cols-3 gap-2">
              {priorityOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPriority(opt.value)}
                  className={`py-2 px-3 border text-center rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    priority === opt.value ? opt.activeClass : opt.inactiveClass
                  }`}
                >
                  {opt.value}
                </button>
              ))}
            </div>
          </div>

          {/* Form buttons */}
          <div className="flex items-end gap-2.5">
            {editingTask ? (
              <>
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 hover:shadow-md text-white font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/20 transition-all duration-150 cursor-pointer"
                >
                  <Save className="h-4 w-4" /> Save Changes
                </button>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-white/5"
                >
                  <X className="h-4 w-4" /> Cancel
                </button>
              </>
            ) : (
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 hover:shadow-md text-white font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-500/10 transition-all duration-150 cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" /> Schedule Task
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
