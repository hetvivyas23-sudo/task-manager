import React, { useState } from "react";
import axios from "axios";
import "./NewTaskModal.css";

function NewTaskModal({ closeModal, refresh }) {
  const [text, setText] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("medium");
  const [status, setStatus] = useState("To Do");
  const [dueDate, setDueDate] = useState("");

  const submit = async () => {
    await axios.post("http://localhost:5000/tasks", {
      text,
      desc,
      priority,
      status,
      dueDate
    });

    refresh();
    closeModal();
  };

  return (
    <div className="modal-bg">
      <div className="modal">

        <h2>New Task</h2>

        <input placeholder="Title" onChange={(e)=>setText(e.target.value)} />
        <textarea placeholder="Description" onChange={(e)=>setDesc(e.target.value)} />

        <select onChange={(e)=>setStatus(e.target.value)}>
          <option>To Do</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <select onChange={(e)=>setPriority(e.target.value)}>
          <option>low</option>
          <option>medium</option>
          <option>high</option>
        </select>

        <input type="date" onChange={(e)=>setDueDate(e.target.value)} />

        <button onClick={submit}>Create</button>
        <button onClick={closeModal}>Cancel</button>

      </div>
    </div>
  );
}

export default NewTaskModal;