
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
        "https://blogsphere-a780.onrender.com/api/users/login",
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
      console.error("Login Error:", error);
      toast.error(
        error.response?.data?.message || "Please fill the required fields",
        { duration: 3000 }
      );
    }
  };

  const inputClass =
    "w-full px-4 py-3 bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-lg outline-none focus:border-[#b58a6b] focus:ring-2 focus:ring-[#b58a6b]/20 transition";

  const labelClass =
    "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f5f3ef] dark:bg-[#171717] px-4 py-10">
      <div className="w-full max-w-md bg-white dark:bg-[#242424] rounded-xl shadow-lg border border-slate-200 dark:border-[#3b3b3b] p-6 sm:p-9">

        {/* Brand */}
        <Link to="/" className="block text-center mb-9">
          <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f5f1e8]">
            Blog<span className="text-[#b58a6b]">Sphere</span>
          </span>
          <p className="text-xs text-slate-500 dark:text-gray-400 tracking-[0.2em] mt-2">
            STORIES BEYOND LIMITS
          </p>
        </Link>

        <form onSubmit={handleLogin}>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-[#f5f1e8] mb-2">
            Welcome Back!
          </h1>

          <p className="text-sm text-slate-500 dark:text-gray-400 mb-7">
            Sign in to continue your blogging journey.
          </p>

          {/* Role */}
          <div className="mb-5">
            <label className={labelClass}>Select Role</label>

            <select
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ colorScheme: "light" }}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="" className="bg-white text-slate-900">
                Select Role
              </option>
              <option value="user" className="bg-white text-slate-900">
                User
              </option>
              <option value="admin" className="bg-white text-slate-900">
                Admin
              </option>
            </select>
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className={labelClass}>Email Address</label>

            <input
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className={labelClass}>Password</label>

            <input
              type="password"
              required
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Register Link */}
          <p className="text-center text-sm text-slate-600 dark:text-gray-400 mb-6">
            New User?{" "}
            <Link
              to="/register"
              className="text-[#a47758] font-semibold hover:text-[#805638] dark:hover:text-[#d6a47f]"
            >
              Register Now
            </Link>
          </p>

          <button
            type="submit"
            className="w-full p-3 bg-[#292722] hover:bg-[#a47758] dark:bg-[#b58a6b] dark:hover:bg-[#c49a7c] rounded-lg text-white font-semibold transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;
