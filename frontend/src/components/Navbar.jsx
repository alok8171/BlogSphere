import { API_URL } from "../config";

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { useAuth } from "../context/AuthProvider";
import axios from "axios";
import toast from "react-hot-toast";

function Navbar() {
  const [show, setShow] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("blogsphere-theme") === "dark";
  });

  const { profile, isAuthenticated, setIsAuthenticated } = useAuth();
  const navigateTo = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem(
      "blogsphere-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const handleLogout = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.get(
        `${API_URL}/api/users/logout`,
        { withCredentials: true }
      );

      localStorage.removeItem("jwt");
      toast.success(data.message);
      setIsAuthenticated(false);
      setShow(false);
      navigateTo("/login");
    } catch (error) {
      console.log(error);
      toast.error("Failed to logout");
    }
  };

  const links = [
    { name: "HOME", path: "/" },
    { name: "BLOGS", path: "/blogs" },
    { name: "DAILY BRIEF", path: "/daily-brief" },
    { name: "CREATORS", path: "/creators" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  const navClass = (path) =>
    `transition-colors duration-200 ${
      location.pathname === path
        ? "text-[#9b603c] dark:text-[#c18a65] font-semibold"
        : "text-[#68635c] dark:text-gray-300 hover:text-[#9b603c] dark:hover:text-[#c18a65]"
    }`;

  const themeButton = (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full border border-[#dedbd4] dark:border-[#444] text-[#292722] dark:text-[#f5f1e8] hover:bg-[#f1eee8] dark:hover:bg-[#333] transition-colors"
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={darkMode ? "Light Mode" : "Dark Mode"}
    >
      {darkMode ? <MdLightMode size={21} /> : <MdDarkMode size={21} />}
    </button>
  );

  return (
    <nav className="bg-[#faf9f6] dark:bg-[#171717] border-b border-[#dedbd4] dark:border-[#333] px-4 py-3 sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto flex items-center justify-between">

        {/* Brand */}
        <Link to="/" className="font-bold text-2xl tracking-tight">
          <span className="text-[#292722] dark:text-[#f5f1e8]">Blog</span>
          <span className="text-[#9b603c] dark:text-[#c18a65]">Sphere</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center mx-6">
          <ul className="flex items-center space-x-6 text-sm font-medium">
            {links.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className={navClass(link.path)}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Auth and Theme */}
        <div className="hidden md:flex items-center space-x-3">
          {themeButton}

          {isAuthenticated && profile?.role === "admin" && (
            <Link
              to="/dashboard"
              className="bg-[#292722] dark:bg-[#c18a65] text-white dark:text-[#171717] font-semibold hover:opacity-85 duration-300 px-4 py-2 rounded"
            >
              DASHBOARD
            </Link>
          )}

          {!isAuthenticated ? (
            <Link
              to="/login"
              className="bg-[#292722] dark:bg-[#c18a65] text-white dark:text-[#171717] font-semibold hover:opacity-85 duration-300 px-5 py-2 rounded"
            >
              LOGIN
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="border border-[#dedbd4] dark:border-[#444] text-[#68635c] dark:text-gray-200 font-semibold hover:bg-[#f1eee8] dark:hover:bg-[#333] duration-300 px-5 py-2 rounded"
            >
              LOGOUT
            </button>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-3">
          {themeButton}

          <button
            className="text-[#292722] dark:text-[#f5f1e8]"
            onClick={() => setShow(!show)}
            aria-label="Toggle menu"
          >
            {show ? <IoCloseSharp size={26} /> : <AiOutlineMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {show && (
        <div className="md:hidden bg-[#faf9f6] dark:bg-[#171717] border-t border-[#dedbd4] dark:border-[#333] mt-3 pt-3">
          <ul className="flex flex-col items-center space-y-4 py-4">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => setShow(false)}
                  className={navClass(link.path)}
                >
                  {link.name}
                </Link>
              </li>
            ))}

            {isAuthenticated && profile?.role === "admin" && (
              <Link
                to="/dashboard"
                onClick={() => setShow(false)}
                className="text-[#9b603c] dark:text-[#c18a65] font-semibold"
              >
                DASHBOARD
              </Link>
            )}

            {!isAuthenticated ? (
              <Link
                to="/login"
                onClick={() => setShow(false)}
                className="bg-[#292722] dark:bg-[#c18a65] text-white dark:text-[#171717] px-5 py-2 rounded"
              >
                LOGIN
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="border border-[#dedbd4] dark:border-[#444] text-[#68635c] dark:text-gray-200 px-5 py-2 rounded"
              >
                LOGOUT
              </button>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
