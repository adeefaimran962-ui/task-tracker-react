import { useState } from "react";

function TaskForm({ addTask }) {
  const [task, setTask] = useState("");

  function handleSubmit() {
    addTask(task);
    setTask("");
  }

  return (
    <div style={{ margin: "20px 0" }}>
      <input
  type="text"
  placeholder="Enter your task..."
  value={task}
  onChange={(e) => setTask(e.target.value)}
  style={{
    padding: "10px",
    width: "70%",
    borderRadius: "6px",
    marginRight: "10px",
  }}
/>

      <button
  onClick={handleSubmit}
  style={{
    padding: "10px 15px",
    cursor: "pointer",
  }}
>
  Add Task
</button>
    </div>
  );
}

export default TaskForm;