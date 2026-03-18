import { createContext, useState } from "react";
import { task as data } from "../data/task";
import { useEffect } from "react";

export const TaskContext = createContext();

export function TaskContextProvider(props) {
    const [tasks, setTasks] = useState([]);

    function createTask(task) {
        setTasks([
            ...tasks,
            {
                ...task,
                id: tasks.length

            }
        ]);
    }

    function deleteTask(taskId) {
        setTasks(tasks.filter(task => task.id !== taskId));
    }
    useEffect(() => {
        setTasks(data);
    }, []);

    return (
        <TaskContext.Provider value={{
            tasks,
            createTask,
            deleteTask
        }}>
            {props.children}
        </TaskContext.Provider>

    );
}

