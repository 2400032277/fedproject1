import React, { useState } from "react";

const Login = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setMessage("Please enter username and password");
      return;
    }

    if (mode === "login") {
      const res = onLogin(username, password);
      if (!res.ok) setMessage(res.msg);
    } else {
      const res = onRegister(username, password);
      if (!res.ok) setMessage(res.msg);
    }
  };

  return (
    <section>
      <h2>{mode === "login" ? "Login" : "Register"}</h2>
      <p>Default admin account: admin / 1234</p>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Username:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button type="submit" className="primary">
          {mode === "login" ? "Login" : "Register"}
        </button>
      </form>

      {message && <p style={{ color: "red" }}>{message}</p>}

      <button
        onClick={() => {
          setMode(mode === "login" ? "register" : "login");
          setMessage("");
        }}
      >
        {mode === "login"
          ? "New user? Register"
          : "Already have an account? Login"}
      </button>
    </section>
  );
};

export default Login;