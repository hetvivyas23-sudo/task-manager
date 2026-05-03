import React, { useEffect, useState } from "react";
import axios from "axios";

function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");

  const API = "http://localhost:5000/tasks";

  // LOAD TASKS
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  // ADD TASK
  const addTask = async () => {
    if (!text) return alert("Enter task name");

    await axios.post(API, {
      text,
      desc,
      priority,
      status: "To Do",
      dueDate
    });

    setText("");
    setDesc("");
    setPriority("Low");
    setDueDate("");

    fetchTasks();
  };

  // DELETE
  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  // UPDATE STATUS
  const updateStatus = async (id) => {
    await axios.put(`${API}/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Tasks</h2>

      <input
        placeholder="Task name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <select onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        type="date"
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={addTask}>+ New Task</button>

      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            <b>{t.text}</b> ({t.status}) - {t.priority}
            <br />
            Due: {t.dueDate}
            <br />

            <button onClick={() => updateStatus(t._id)}>✔</button>
            <button onClick={() => deleteTask(t._id)}>❌</button>

            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyTasks;