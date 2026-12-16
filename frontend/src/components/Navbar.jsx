
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { useAuth } from "../context/AuthProvider";
import axios from "axios";
import toast from "react-hot-toast";

function Navbar() {
  const [show, setShow] = useState(false);
  const { profile, isAuthenticated, setIsAuthenticated } = useAuth();
  const navigateTo = useNavigate();
  const location = useLocation();

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.get(
        "http://localhost:4001/api/users/logout",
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
    { name: "CREATORS", path: "/creators" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  const navClass = (path) =>
    `transition-colors duration-200 ${
      location.pathname === path
        ? "text-sky-600 font-semibold"
        : "text-gray-700 hover:text-sky-500"
    }`;

  return (
    <nav className="bg-white shadow-md px-4 py-3 sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between">

        {/* Brand */}
        <Link to="/" className="font-bold text-2xl tracking-tight">
          <span className="text-gray-900">Blog</span>
          <span className="text-sky-500">Sphere</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center mx-6">
          <ul className="flex items-center space-x-7 text-sm font-medium">
            {links.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className={navClass(link.path)}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center space-x-2">
          {isAuthenticated && profile?.role === "admin" && (
            <Link
              to="/dashboard"
              className="bg-sky-500 text-white font-semibold hover:bg-sky-600 duration-300 px-4 py-2 rounded"
            >
              DASHBOARD
            </Link>
          )}

          {!isAuthenticated ? (
            <Link
              to="/login"
              className="bg-red-600 text-white font-semibold hover:bg-red-700 duration-300 px-5 py-2 rounded"
            >
              LOGIN
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-sky-500 text-white font-semibold hover:bg-sky-600 duration-300 px-5 py-2 rounded"
            >
              LOGOUT
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setShow(!show)}
          aria-label="Toggle menu"
        >
          {show ? <IoCloseSharp size={26} /> : <AiOutlineMenu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {show && (
        <div className="md:hidden bg-white border-t mt-3 pt-3">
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
                className="text-sky-600 font-semibold"
              >
                DASHBOARD
              </Link>
            )}

            {!isAuthenticated ? (
              <Link
                to="/login"
                onClick={() => setShow(false)}
                className="bg-sky-500 text-white px-5 py-2 rounded"
              >
                LOGIN
              </Link>
            ) : (
              <button
                onClick={handleLogout}
                className="bg-sky-500 text-white px-5 py-2 rounded"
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
