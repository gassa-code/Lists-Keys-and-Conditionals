# Task Manager - Technical Reflection

## Question 1: How did you ensure unique keys for your list items?


I used the `task.id` property as the unique key for each TaskItem component.

 Each task has a unique identifier (`id`) that comes from the data structure itself
The task ID remains constant throughout the task's lifecycle, even when other properties change
 React can efficiently track and update individual components when the key is stable and unique
Using the direct ID is cleaner than creating composite keys like `task-item-${task.id}`



## Question 2: What considerations did you make when implementing the filtering functionality?

useMemo Hook: Wrapped the filtering logic in `useMemo` to prevent unnecessary recalculations
Dependency Array: Included `[tasks, filters]` to ensure filtering updates when relevant data changes


AND Logic: Multiple filters work together (AND operation) rather than OR
Exact Matching: Used strict equality (`!==`) for precise filtering



## Question 3: How did you handle state updates for task status changes?

I implement using:
const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
  setTasks(tasks.map(task => 
    task.id === taskId ? { ...task, status: newStatus } : task
  ));
};
```

### Approach & Reasoning:


i Used `{ ...task, status: newStatus }` to create a new task object
Array Map: Created a new array instead of modifying the existing one
React Best Practice: Followed React's principle of immutability for proper re-rendering


 Error Prevention:
ID Matching: Used strict equality to find the correct task
Conditional Update: Only the target task gets updated, others remain unchanged



## Question 4: What challenges did you face when implementing conditional rendering?

Implementation Examples:
// Empty state rendering
if (tasks.length === 0) {
  return (
    <div className="empty-state">
      <h3>No tasks found</h3>
      <p>Add some tasks to get started!</p>
    </div>
  );
}

// Filter results display
{(filters.status || filters.priority) && (
  <div className="results-info">
    <p>
      Showing {filteredTasks.length} of {tasks.length} tasks
      {filteredTasks.length !== tasks.length && ' (filtered)'}
    </p>
  </div>
)}

// Clear filters button
{(filters.status || filters.priority) && (
  <button className="clear-btn" onClick={clearFilters}>
    Clear Filters
  </button>
)}
```

### Challenges Faced:


Challenge: Deciding between showing "no tasks" vs "no filtered results"
Solution: Used different empty states based on whether filters are active
Learning: Context matters for empty state messaging


#### Nested Conditional Rendering**
Challenge: Multiple levels of conditions (filters AND filtered results)
Solution: Kept conditions at appropriate component levels
Learning: Avoid deeply nested ternary operators



