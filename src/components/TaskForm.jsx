import React, { useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";

const TaskForm = ({ dispatch }) => {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    dispatch({ type: "ADD_TASK", payload: task });
    setTask("");
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Enter a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <Button variant="primary" type="submit">
          Add Task
        </Button>
      </InputGroup>
    </Form>
  );
};

export default TaskForm;
