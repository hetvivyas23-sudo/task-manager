import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  // 🔴 OVERDUE LOGIC
  const isOverdue = (task) => {
    if (!task.dueDate) return false;

    const today = new Date();
    const due = new Date(task.dueDate + "T23:59:59");

    return due < today && task.status !== "Done";
  };

  // 📊 COUNTS
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Done").length;
  const inProgress = tasks.filter(t => t.status === "In Progress").length;
  const overdue = tasks.filter(t => isOverdue(t)).length;

  const completionRate =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  // 👋 GREETING
  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="dashboard">
      <h1>{getGreeting()}, Hetvi!!👋</h1>
      <p>Here's what's happening with your tasks today.</p>

      {/* CARDS */}
      <div className="cards">
        <div className="card blue">
          <h2>{total}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="card yellow">
          <h2>{inProgress}</h2>
          <p>In Progress</p>
        </div>

        <div className="card green">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

        <div className="card red">
          <h2>{overdue}</h2>
          <p>Overdue</p>
        </div>
      </div>

      {/* LOWER SECTION */}
      <div className="grid">

        {/* COMPLETION */}
        <div className="box">
          <h3>Completion Rate</h3>
          <h1>{completionRate}%</h1>

          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>

          <p>{completed} of {total} tasks completed</p>
        </div>

        {/* RECENT TASKS */}
        <div className="box">
          <h3>Recent Tasks</h3>

          {tasks.slice(0, 5).map((task) => (
            <p key={task.id}>
              {task.text} - {task.status}
              {isOverdue(task) && (
                <span className="overdue-text"> (Overdue)</span>
              )}
            </p>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;