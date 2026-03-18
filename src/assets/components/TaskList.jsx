import TaskCard from "./TaskCard";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext"; 

function TaskList() { // Destructure 'tasks' and 'deleteTask' from props
  const { tasks, deleteTask } = useContext(TaskContext);
  
  if (!tasks || tasks.length === 0) {
    return <h1 className="text-white text-4xl font-bold text-center">No hay tareas aún</h1>;
  }
  function mostrarAlerta(taskId) { // Pass taskId to the alert function
    alert(taskId);
  }
  return (
     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          mostrarAlerta={mostrarAlerta}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}
export default TaskList;
