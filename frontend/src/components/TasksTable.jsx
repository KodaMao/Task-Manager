import React from 'react';
import './TasksTable.css';
import AddTaskModal from './AddTaskModal';

const TasksTable = ({ tasks, onTaskAdded, userId, onTaskDeleted }) => {
    const [isModalOpen, setIsModalOpen] = React.useState(false);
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

    const handleAddTask = (newTask) => {
        onTaskAdded(newTask);
    };

      const handleDeleteTask = (taskId) => {
        onTaskDeleted(taskId);
    };

    return (
        <div className="tasks-table-container">
            <h2>Tasks ({tasks.length})</h2>

            <table className="tasks-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Due Date</th>
                        <th>Actions</th>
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
                            <td className="task-priority">
                                <span className={`priority-indicator priority-${task.priority}`}>
                                    {task.priority === 1 && 'Low'}
                                    {task.priority === 2 && 'Medium'}
                                    {task.priority === 3 && 'High'}
                                    {task.priority === 4 && 'Critical'}
                                </span>
                            </td>
                            <td className="task-due-date">
                                {formatDate(task.dueDate)}
                            </td>
                                         <td className="task-actions">
                                <button 
                                    className="delete-btn"
                                    onClick={() => handleDeleteTask(task.id)}
                                    title="Delete task"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {tasks.length > 0 && (<button
                className="add-task-btn"
                onClick={() => setIsModalOpen(true)}
            >
                + Add New Task
            </button>)}
            {tasks.length === 0 && (
                <div className="no-tasks">
                    <p>No tasks found</p>
                    <button
                        className="add-task-btn"
                        onClick={() => setIsModalOpen(true)}
                    >
                        Create Your First Task
                    </button>
                </div>
            )}

            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAddTask={handleAddTask}
                userId={userId}
            />
        </div>
    );
};

export default TasksTable;