import { useEffect, useState } from 'react';
import api from "../api/axios"
import TasksTable from './TasksTable';

function Tasks({ user }) {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = () => {
    api.get(`/tasks/User/${user.id}`)
      .then(res => {
        setTasks(res.data);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchTasks();
  }, [user.id]);

  const handleAddTask = async (newTask) => {
    try {
      const response = await api.post('/Tasks', newTask);
      fetchTasks();
      return { success: true, error: null };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to add task'
      };
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/Tasks/${taskId}`);
      fetchTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  return (
    <div>
      <TasksTable tasks={tasks} onTaskAdded={handleAddTask} userId={user.id}  onTaskDeleted={handleDeleteTask}/>
    </div>
  );
}

export default Tasks;
