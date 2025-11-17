import React from "react";
import TaskManager from "./components/TaskManager";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">React Task Manager</h1>
      <TaskManager />
    </div>
  );
}

export default App;
