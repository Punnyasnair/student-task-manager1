import { useTasks } from '../context/TaskContext';
import { BookOpen, Sparkles } from 'lucide-react';

export default function EmptyState() {
  const { filter } = useTasks();

  const getContent = () => {
    switch (filter) {
      case 'Completed':
        return {
          title: 'No Completed Tasks Yet',
          desc: "Keep ticking off your academic goals! As soon as you complete a task, check it off here.",
        };
      case 'Pending':
        return {
          title: 'Absolute Free Time!',
          desc: "All scheduled assignments are fully complete. Nice job keeping on top of your courses!",
        };
      default:
        return {
          title: 'Add Your First Task',
          desc: 'Get organized! Add your lectures, exam deadlines, and textbook reading projects to begin scheduling.',
        };
    }
  };

  const content = getContent();

  return (
    <div
      className="text-center py-14 px-6 bg-[#0F0F12] border border-white/5 rounded-2xl flex flex-col items-center justify-center shadow-lg"
      id="empty-state-card"
    >
      <div className="relative mb-4 flex items-center justify-center">
        <div className="p-4 bg-indigo-500/10 rounded-full text-indigo-400">
          <BookOpen className="h-8 w-8" />
        </div>
        {filter === 'Pending' && (
          <Sparkles className="absolute -top-1 -right-1 h-5 w-5 text-amber-500 animate-pulse" />
        )}
      </div>

      <h3 className="text-base font-bold text-white font-display mb-1.5">
        {content.title}
      </h3>
      <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed font-semibold">
        {content.desc}
      </p>
    </div>
  );
}
