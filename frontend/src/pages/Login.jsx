
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

function Login() {
  const { setIsAuthenticated, setProfile } = useAuth();
  const navigateTo = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:4001/api/users/login",
        { email, password, role },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      localStorage.setItem("jwt", data.token);
      toast.success(data.message || "User logged in successfully", {
        duration: 3000,
      });

      setProfile(data.user);
      setIsAuthenticated(true);
      setEmail("");
      setPassword("");
      setRole("");
      navigateTo("/");
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Please fill the required fields",
        { duration: 3000 }
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-slate-100 p-7 sm:p-9">

        {/* Brand */}
        <Link to="/" className="block text-center mb-8">
          <span className="text-3xl font-bold tracking-tight text-slate-900">
            Blog<span className="text-sky-500">Sphere</span>
          </span>
          <p className="text-xs text-slate-400 tracking-widest mt-1">
            STORIES BEYOND LIMITS
          </p>
        </Link>

        <form onSubmit={handleLogin}>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">
            Welcome Back!
          </h1>
          <p className="text-sm text-slate-500 mb-7">
            Sign in to continue your blogging journey.
          </p>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Select Role
          </label>
          <select
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 mb-5 border border-slate-200 rounded-lg bg-white outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
          >
            <option value="">Select Role</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <div className="mb-5">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
            />
          </div>

          <p className="text-center text-sm text-slate-600 mb-6">
            New User?{" "}
            <Link
              to="/register"
              className="text-sky-600 font-semibold hover:text-sky-700"
            >
              Register Now
            </Link>
          </p>

          <button
            type="submit"
            className="w-full p-3 bg-red-600 hover:bg-red-700 duration-300 rounded-lg text-white font-semibold shadow-sm"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
