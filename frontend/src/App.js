import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import MyTasks from "./components/MyTasks";
import "./App.css";

function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="app">
      <Sidebar setPage={setPage} />

      {page === "dashboard" && <Dashboard />}
      {page === "tasks" && <MyTasks />}
    </div>
  );
}

export default App;