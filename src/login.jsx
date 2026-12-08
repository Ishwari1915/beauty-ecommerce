
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("beautyBlissUsers") || "[]");

    if (isRegister) {
      const exists = users.find(user => user.email === form.email);

      if (exists) {
        alert("Account already exists. Please Login.");
        setIsRegister(false);
        return;
      }

      const newUser = { ...form };
      users.push(newUser);
      localStorage.setItem("beautyBlissUsers", JSON.stringify(users));
      alert("Registration successful! Please Login.");
      setIsRegister(false);
      return;
    }

    const user = users.find(
      u => u.email === form.email && u.password === form.password
    );

    if (!user) {
      alert("Invalid Email or Password!");
      return;
    }

    localStorage.setItem("beautyBlissLoggedIn", JSON.stringify({
      name: user.name,
      email: user.email
    }));

    alert("Login Successful!");
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Beauty Bliss</h1>
        <h2>{isRegister ? "Create Account" : "Welcome Back!"}</h2>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <input
                placeholder="Full Name"
                required
                onChange={e => setForm({...form, name: e.target.value})}
              />
              <input
                placeholder="Mobile Number"
                pattern="[0-9]{10}"
                required
                onChange={e => setForm({...form, mobile: e.target.value})}
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={form.password}
            onChange={e => setForm({...form, password: e.target.value})}
          />

          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p>
          {isRegister ? "Already have an account?" : "New to Beauty Bliss?"}
          <button
            type="button"
            className="switch-auth"
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Login" : "Create Account"}
          </button>
        </p>

        <Link to="/">← Back to Home</Link>
      </div>
    </div>
  );
}

export default Login;
