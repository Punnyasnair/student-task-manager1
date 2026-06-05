export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Pending' | 'Completed';

export interface Task {
  id: string;
  name: string;
  description: string;
  priority: Priority;
  status: Status;
  createdAt: number;
}

export type FilterType = 'All' | 'Pending' | 'Completed';
