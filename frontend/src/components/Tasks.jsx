import { useEffect, useState } from 'react';
import api from "../api/axios"
import TasksTable from './TasksTable';

function Tasks({ user }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get(`/tasks/User/${user.id}`)
      .then(res => {
        setTasks(res.data);
      })
      .catch(err => console.error(err));
  }, [user.id]);

  return (
    <div>
      <TasksTable tasks={tasks} />  
    </div>
  );
}

export default Tasks;
