import { useState, useMemo } from 'react';
import type { Task, TaskStatus } from './types/requirements';
import TaskList from './components/TaskList/TaskList.requirements';
import TaskFilter from './components/TaskFilter/TaskFilter.requirements';
import './App.css';

// Some sample tasks
const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Task 1',
    description: 'Description 1',
    status: 'pending',
    priority: 'low',
    dueDate: '2023-12-31'
  },
  {
    id: '2', 
    title: 'Task 2',
    description: 'Description 2',
    status: 'in-progress',
    priority: 'medium',
    dueDate: '2024-01-01'
  },
  {
    id: '3',
    title: 'Task 3', 
    description: 'Description 3',
    status: 'completed',
    priority: 'high',
    dueDate: '2024-01-02'
  }
];

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filters, setFilters] = useState<{
    status?: TaskStatus;
    priority?: 'low' | 'medium' | 'high';
  }>({});

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const handleDelete = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
  };

  // Filter the tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filters.status && task.status !== filters.status) {
        return false;
      }
      if (filters.priority && task.priority !== filters.priority) {
        return false;
      }
      return true;
    });
  }, [tasks, filters]);

  return (
    <div className="app">
      <header className="header">
        <h1>Tasks</h1>
        <p>Manage your tasks efficiently</p>
      </header>

      <TaskFilter onFilterChange={handleFilterChange} />

      {(filters.status || filters.priority) && (
        <div className="results-info">
          <p>
            Showing {filteredTasks.length} of {tasks.length} tasks
            {filteredTasks.length !== tasks.length && ' (filtered)'}
          </p>
        </div>
      )}

      <TaskList
        tasks={filteredTasks}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />

      <footer className="footer">
        <p>Built with React & TypeScript</p>
      </footer>
    </div>
  );
}

export default App;
