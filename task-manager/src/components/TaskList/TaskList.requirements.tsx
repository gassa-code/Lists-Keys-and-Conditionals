import React from 'react';
import type { TaskListProps } from '../../types/requirements';
import TaskItem from '../TaskItem/TaskItem.requirements';
import './TaskList.css';

const TaskList: React.FC<TaskListProps> = ({ tasks, onStatusChange, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks found</h3>
        <p>Add some tasks to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <div className="tasks">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
