import React, { useState } from 'react';
import type { TaskFilterProps, TaskStatus } from '../../types/requirements';
import './TaskFilter.css';

const TaskFilter: React.FC<TaskFilterProps> = ({ onFilterChange }) => {
  const [filters, setFilters] = useState<{
    status?: TaskStatus;
    priority?: 'low' | 'medium' | 'high';
  }>({});

  const handleStatusChange = (status: TaskStatus | '') => {
    const newFilters = {
      ...filters,
      status: status === '' ? undefined : status
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriorityChange = (priority: 'low' | 'medium' | 'high' | '') => {
    const newFilters = {
      ...filters,
      priority: priority === '' ? undefined : priority
    };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const emptyFilters = {};
    setFilters(emptyFilters);
    onFilterChange(emptyFilters);
  };

  return (
    <div className="filter-container">
      <div className="filter-row">
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select 
            value={filters.status || ''} 
            onChange={(e) => handleStatusChange(e.target.value as TaskStatus | '')}
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Filter by Priority:</label>
          <select 
            value={filters.priority || ''} 
            onChange={(e) => handlePriorityChange(e.target.value as 'low' | 'medium' | 'high' | '')}
          >
            <option value="">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {(filters.status || filters.priority) && (
          <button className="clear-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskFilter;
