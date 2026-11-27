function Sidebar({ setPage }) {

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="sidebar">

      <div className="bottom-menu">

        <button onClick={() => setPage("dashboard")}>
          Dashboard
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Sidebar;