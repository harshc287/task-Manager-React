import React, { useReducer, useEffect } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import { taskReducer } from "../hooks/TaskReducer";
import "bootstrap/dist/css/bootstrap.min.css";

const TaskManager = () => {
  const initialState = JSON.parse(localStorage.getItem("tasks")) || [];

  const [tasks, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <div className="card shadow p-4">
      <TaskForm dispatch={dispatch} />
      <TaskList tasks={tasks} dispatch={dispatch} />
    </div>
  );
};

export default TaskManager;
