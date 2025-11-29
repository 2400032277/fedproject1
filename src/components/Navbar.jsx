import React from "react";

const Navbar = ({ setPage, currentUser, onLogout }) => {
  return (
    <nav className="navbar">
      <h1 className="logo">Indian Constitution Awareness</h1>
      <div className="nav-links">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("framework")}>Framework</button>
        <button onClick={() => setPage("rights")}>Fundamental Rights</button>
        <button onClick={() => setPage("duties")}>Fundamental Duties</button>
        <button onClick={() => setPage("roles")}>Roles</button>
        <button onClick={() => setPage("quiz")}>Quiz</button>

        {!currentUser && (
          <button onClick={() => setPage("login")}>Login / Register</button>
        )}
        {currentUser && (
          <>
            <button onClick={() => setPage("roleSelect")}>
              My Role
            </button>
            <button onClick={onLogout}>Logout ({currentUser.username})</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;