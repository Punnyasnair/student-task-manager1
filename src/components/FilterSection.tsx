import { useTasks } from '../context/TaskContext';
import { FilterType } from '../types';

export default function FilterSection() {
  const { filter, setFilter, tasks } = useTasks();

  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  const filters: { value: FilterType; label: string; count: number }[] = [
    { value: 'All', label: 'All Assignments', count: totalCount },
    { value: 'Pending', label: 'In Progress / Pending', count: pendingCount },
    { value: 'Completed', label: 'Completed', count: completedCount },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6" id="filter-wrapper">
      <div className="flex flex-wrap gap-1 p-1 bg-[#0F0F12] border border-white/5 rounded-xl" id="filter-pill-container">
        {filters.map((f) => {
          const isActive = filter === f.value;
          return (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/10'
                  : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>{f.label}</span>
              <span
                className={`inline-flex items-center justify-center rounded-md text-[10px] px-1.5 py-0.5 font-bold font-mono transition-colors ${
                  isActive ? 'bg-indigo-700 text-white' : 'bg-white/5 text-slate-400'
                }`}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs font-semibold text-slate-500" id="filter-summary-text">
        Showing{' '}
        <span className="text-indigo-400 font-bold font-mono text-sm leading-none align-middle">
          {filter === 'All'
            ? totalCount
            : filter === 'Pending'
            ? pendingCount
            : completedCount}
        </span>{' '}
        task(s)
      </p>
    </div>
  );
}
