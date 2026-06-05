import { useTasks } from '../context/TaskContext';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';

export default function TaskList() {
  const { tasks, filter } = useTasks();

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'Completed') return t.status === 'Completed';
    if (filter === 'Pending') return t.status === 'Pending';
    return true; // For 'All' filter
  });

  // Sort: Pending first, newer items first
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    // If different statuses, put Pending first
    if (a.status !== b.status) {
      return a.status === 'Pending' ? -1 : 1;
    }
    // Otherwise, newer first
    return b.createdAt - a.createdAt;
  });

  if (sortedTasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      id="task-grid-view"
    >
      {sortedTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
