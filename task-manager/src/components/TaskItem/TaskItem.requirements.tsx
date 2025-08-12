import React from 'react';
import type { TaskItemProps, TaskStatus } from '../../types/requirements';

const TaskItem: React.FC<TaskItemProps> = ({ task, onStatusChange, onDelete }) => {
  const getPriorityColor = (priority: 'low' | 'medium' | 'high'): string => {
    switch (priority) {
      case 'high': return '#ff4757';
      case 'medium': return '#ffa502';
      case 'low': return '#2ed573';
      default: return '#666';
    }
  };

  const getStatusColor = (status: TaskStatus): string => {
    switch (status) {
      case 'completed': return '#2ed573';
      case 'in-progress': return '#3742fa';
      case 'pending': return '#ffa502';
      default: return '#666';
    }
  };

  return (
    <div 
      style={{
        border: '1px solid #e1e5e9',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '16px',
        backgroundColor: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Task Title and Delete Button */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '12px'
      }}>
        <h3 style={{
          margin: 0,
          color: '#2c3e50',
          fontSize: '18px',
          fontWeight: '600'
        }}>
          {task.title}
        </h3>
        <button
          onClick={() => onDelete(task.id)}
          style={{
            background: '#ff4757',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 16px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ff3838';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ff4757';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Delete
        </button>
      </div>

      {/* Task Description */}
      <p style={{
        color: '#666',
        margin: '0 0 16px 0',
        fontSize: '14px',
        lineHeight: '1.5'
      }}>
        {task.description}
      </p>

      {/* Status Dropdown */}
      <div style={{ marginBottom: '16px' }}>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          style={{
            padding: '10px 16px',
            border: '2px solid #e1e5e9',
            borderRadius: '6px',
            backgroundColor: getStatusColor(task.status),
            color: 'white',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer',
            outline: 'none',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = '#3742fa';
            e.target.style.boxShadow = '0 0 0 3px rgba(55, 66, 250, 0.1)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#e1e5e9';
            e.target.style.boxShadow = 'none';
          }}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Task Details */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '12px',
        color: '#666'
      }}>
        <span style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          Priority: 
          <strong style={{ 
            color: getPriorityColor(task.priority),
            textTransform: 'lowercase'
          }}>
            {task.priority}
          </strong>
        </span>
        <span>
          Due: {new Date(task.dueDate).toLocaleDateString('en-US')}
        </span>
      </div>
    </div>
  );
};

export default TaskItem;
