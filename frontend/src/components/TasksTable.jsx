import React from 'react';
import './TasksTable.css';

const TasksTable = ({ tasks }) => {
  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString || dateString === '0001-01-01T00:00:00') {
      return 'Not updated';
    }
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  // Check if task is overdue
  const isOverdue = (dueDate, isDone) => {
    if (isDone) return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="tasks-table-container">
      <h2>Tasks ({tasks.length})</h2>
      
      <table className="tasks-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr 
              key={task.id}
              className={`
                ${task.isDone ? 'task-completed' : ''}
                ${isOverdue(task.dueDate, task.isDone) ? 'task-overdue' : ''}
              `}
            >
              <td className="task-title">
                {task.title}
                {isOverdue(task.dueDate, task.isDone) && (
                  <span className="overdue-badge">Overdue</span>
                )}
              </td>
              <td className="task-status">
                <span className={`status-indicator ${task.isDone ? 'done' : 'pending'}`}>
                  {task.isDone ? 'Completed' : 'Pending'}
                </span>
              </td>
              <td className="task-due-date">
                {formatDate(task.dueDate)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {tasks.length === 0 && (
        <div className="no-tasks">No tasks found</div>
      )}
    </div>
  );
};

export default TasksTable;