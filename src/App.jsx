import { useState, useEffect } from "react";

function App() {

  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});
  const [input, setInput] = useState("");
  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  const addTask = () => {
    if (input.trim() === "") return;

    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((task, i) => i !== index);
    setTasks(newTasks);
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    setTasks(updated);
  };

  return (
  <div
    style={{
      maxWidth: "600px",
      margin: "0 auto",
      fontFamily: "Arial",
      background: "#f4f6f8",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
    }}
  >
    <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
      📝 Task Manager
    </h1>

    <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
  if (e.key === "Enter") addTask();
}}
        placeholder="Add a new task..."
        style={{
          flex: 1,
          padding: "12px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          fontSize: "16px"
        }}
      />

      <button
        onClick={addTask}
        style={{
          padding: "12px 20px",
          background: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Add
      </button>
    </div>

    <p style={{ marginBottom: "10px", color: "#555" }}>
      Total Tasks: {tasks.length}
    </p>

    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.length === 0 && (
  <p style={{textAlign:"center",color:"#888"}}>
    No tasks yet. Add one!
  </p>
)}
      {tasks.map((task, index) => (
        <li
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "white",
            padding: "12px",
            borderRadius: "6px",
            marginBottom: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
          }}
        >
          <span
            onClick={() => toggleTask(index)}
            style={{
              cursor: "pointer",
              textDecoration: task.completed ? "line-through" : "none",
              color: task.completed ? "#888" : "#333"
            }}
          >
            {task.text}
          </span>

          <button
            onClick={() => deleteTask(index)}
            style={{
              background: "#dc3545",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  </div>
);
}

export default App;