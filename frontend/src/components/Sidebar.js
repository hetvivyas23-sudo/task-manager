function Sidebar({ setPage }) {
  return (
    <div className="sidebar">
      <h2>TaskFlow</h2>

      <p onClick={() => setPage("dashboard")}>Dashboard</p>
      <p onClick={() => setPage("tasks")}>My Tasks</p>
    </div>
  );
}

export default Sidebar;