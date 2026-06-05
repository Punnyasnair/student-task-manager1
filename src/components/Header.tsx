import { useTasks } from '../context/TaskContext';
import { GraduationCap, CheckCircle } from 'lucide-react';

export default function Header() {
  const { tasks } = useTasks();
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <header className="py-6 border-b border-white/5 mb-8" id="app-header">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/20">
            <GraduationCap className="h-6 w-6" id="header-logo-icon" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white font-display">
              Student Task Manager
            </h1>
            <p className="text-xs font-medium text-slate-500">
              Track assignments, study sessions, and campus deadlines.
            </p>
          </div>
        </div>

        {/* Progress Tracker (Real summary representation, not telemetry) */}
        {total > 0 && (
          <div className="bg-[#0F0F12] border border-white/5 rounded-xl p-3.5 flex items-center gap-4 self-start md:self-auto min-w-[240px]">
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-1">
                <span>Academic Progress</span>
                <span className="text-indigo-400 font-mono font-bold">{percentage}%</span>
              </div>
              <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1 font-medium">
                {completed} of {total} tasks completed
              </p>
            </div>
            <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-indigo-500/10 text-indigo-400">
              <CheckCircle className="h-5 w-5" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
