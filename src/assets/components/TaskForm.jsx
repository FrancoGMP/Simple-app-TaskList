import { use, useState } from 'react';
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { createTask } = useContext(TaskContext);

  const handleSubmit = (e) => {
    e.preventDefault();

    createTask({ title, description });
    setTitle("");
    setDescription("");
  };
  return (
    <div className="task-form max-w-md mx-auto">

      

      <form onSubmit={handleSubmit} className='bg-slate-800 p-10 mb-4'>
        <label htmlFor="task-title" className='text-2xl font-bold text-white mb-3'>Crea tu tarea:</label>

        <input
          type="text"
          id="task-title"
          name="task-title"
          placeholder="escribe tu tarea"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          autoFocus
          className="bg-white text-black p-2 rounded w-full mb-3"
        />

        <textarea
          name="task-description"
          id="task-description"
          placeholder="escribe la descripción de tu tarea "
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="bg-white text-black p-2 rounded w-full mb-3"
        ></textarea>

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 rounded">
          Add Task
        </button>
      </form>
    </div>
  );
}
export default TaskForm;