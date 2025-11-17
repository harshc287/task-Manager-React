import React from "react";
import { ListGroup, Button } from "react-bootstrap";

const TaskItem = ({ task, dispatch }) => {
  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.text}
      </span>
      <div>
        <Button
          size="sm"
          variant={task.completed ? "secondary" : "success"}
          onClick={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}
          className="me-2"
        >
          {task.completed ? "Undo" : "Complete"}
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
        >
          Delete
        </Button>
      </div>
    </ListGroup.Item>
  );
};

export default TaskItem;
