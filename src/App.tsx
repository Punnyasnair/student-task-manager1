import { TaskProvider } from './context/TaskContext';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import FilterSection from './components/FilterSection';
import TaskList from './components/TaskList';
import { BookMarked, ShieldCheck } from 'lucide-react';

export default function App() {
  return (
    <TaskProvider>
      <div 
        className="min-h-screen bg-[#0A0A0C] text-slate-300 antialiased selection:bg-indigo-500/25 pb-16 font-sans"
        id="app-root-viewport"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
          <div className="space-y-6">
            
            {/* Header section */}
            <Header />

            {/* Core application body */}
            <div className="grid grid-cols-1 gap-6 font-sans">
              {/* Form Input Block */}
              <TaskForm />

              {/* Filtering Block */}
              <div>
                <FilterSection />

                {/* Grid list of cards */}
                <TaskList />
              </div>
            </div>

            {/* Footer / Info panel */}
            <footer className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-500">
              <div className="flex items-center gap-2">
                <BookMarked className="h-4 w-4 text-slate-600" />
                <span>Academic Semester Organizer — Student Task Tracker</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 text-slate-400 px-3 py-1 rounded-full text-[10px] border border-white/5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                <span>Auto-saved to Local Storage</span>
              </div>
            </footer>

          </div>
        </div>
      </div>
    </TaskProvider>
  );
}
