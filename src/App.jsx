import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Framework from "./components/Framework.jsx";
import FundamentalRights from "./components/FundamentalRights.jsx";
import FundamentalDuties from "./components/FundamentalDuties.jsx";
import Roles from "./components/Roles.jsx";
import Quiz from "./components/Quiz.jsx";
import Login from "./components/Login.jsx";
import RoleDashboard from "./components/RoleDashboard.jsx";

const App = () => {
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null); // {username, role}
  const [users, setUsers] = useState([
    { username: "admin", password: "1234" }, // default account
  ]);

  const handleLogin = (username, password) => {
    const found = users.find(
      (u) => u.username === username && u.password === password
    );
    if (found) {
      setCurrentUser({ username, role: "" });
      setPage("roleSelect");
      return { ok: true };
    }
    return { ok: false, msg: "Invalid username or password" };
  };

  const handleRegister = (username, password) => {
    if (users.some((u) => u.username === username)) {
      return { ok: false, msg: "Username already exists" };
    }
    const newUser = { username, password };
    setUsers([...users, newUser]);
    setCurrentUser({ username, role: "" });
    setPage("roleSelect");
    return { ok: true };
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setPage("home");
  };

  const handleRoleSelect = (role) => {
    setCurrentUser((prev) => ({ ...prev, role }));
    setPage("roleInfo");
  };

  const renderPage = () => {
    // Not logged in: show Home or Login
    if (!currentUser && page !== "login") {
      return <Home />;
    }

    if (!currentUser && page === "login") {
      return (
        <Login onLogin={handleLogin} onRegister={handleRegister} />
      );
    }

    // Logged in: first select role, then see info
    if (currentUser && page === "roleSelect") {
      return (
        <RoleDashboard
          mode="select"
          onRoleSelect={handleRoleSelect}
        />
      );
    }

    if (currentUser && page === "roleInfo") {
      return (
        <RoleDashboard
          mode="info"
          currentRole={currentUser.role}
          onRoleSelect={handleRoleSelect}
        />
      );
    }

    // After login, normal pages are available
    switch (page) {
      case "framework":
        return <Framework />;
      case "rights":
        return <FundamentalRights />;
      case "duties":
        return <FundamentalDuties />;
      case "roles":
        return <Roles />;
      case "quiz":
        return <Quiz />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app">
      <Navbar
        setPage={setPage}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="content">{renderPage()}</main>
    </div>
  );
};

export default App;