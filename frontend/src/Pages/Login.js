// src/pages/Login.js
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // 👈 yaha se context

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const { setAuth } = useAuth(); // 👈 context se setAuth

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      // backend returns { token, user }
      const auth = { token: res.data.token, user: res.data.user };
      localStorage.setItem("auth", JSON.stringify(auth));
      setAuth(auth); // 👈 context update

      if (res.data.user.role === "admin") {
        nav("/admin");
      } else {
        nav("/employee");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <div className="w-full max-w-4xl grid grid-cols-2 gap-8 items-center p-6">
        <div className="bg-white p-8 rounded shadow">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">Task Manager</h1>
          <form onSubmit={submit} className="space-y-3">
            <input
              className="w-full border px-3 py-2 rounded"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="w-full border px-3 py-2 rounded"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="w-full bg-blue-600 text-white py-2 rounded">
              Log In
            </button>
          </form>
          <p className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-600">Sign up</Link>
          </p>
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-semibold mb-2">Welcome to TaskManager</h2>
          <p className="text-gray-600">
            Admin and Employee dashboards with quick workflow
          </p>
          <div className="mt-6 bg-white p-6 rounded shadow">
            <p className="text-sm text-gray-700">
              Use this app to assign, submit, review and close tasks quickly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
