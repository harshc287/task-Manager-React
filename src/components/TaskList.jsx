import React from "react";
import TaskItem from "./TaskItem"
import { ListGroup } from "react-bootstrap";

const TaskList = ({ tasks, dispatch }) => {
  if (tasks.length === 0) {
    return <p className="text-center text-muted">No tasks added yet.</p>;
  }

  return (
    <ListGroup>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} dispatch={dispatch} />
      ))}
    </ListGroup>
  );
};

export default TaskList;
