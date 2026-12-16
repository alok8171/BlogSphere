import { API_URL } from "../config";

import React, { useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { CiMenuBurger } from "react-icons/ci";
import { BiSolidLeftArrowAlt } from "react-icons/bi";
import toast from "react-hot-toast";

function Sidebar({ component, setComponent }) {
  const { profile, setIsAuthenticated } = useAuth();
  const navigateTo = useNavigate();
  const [show, setShow] = useState(false);

  // Support both profile.user and direct profile formats
  const user = profile?.user || profile;

  const handleComponents = (value) => {
    setComponent(value);
    setShow(false);
  };

  const gotoHome = () => {
    navigateTo("/");
  };

  const handleLogout = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.get(
        `${API_URL}/api/users/logout`,
        { withCredentials: true }
      );

      toast.success(data.message);
      localStorage.removeItem("jwt");
      setIsAuthenticated(false);
      navigateTo("/login");
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data?.message || "Failed to logout"
      );
    }
  };

  const menuClass = (name, lightColor) =>
    `w-full px-4 py-3 rounded-lg font-medium transition duration-300
    ${lightColor}
    dark:!bg-[#292929] dark:!text-[#d6d0c8] dark:border dark:border-[#3d3d3d]
    dark:hover:!bg-[#39312b] dark:hover:!text-[#c18a65]
    ${
      component === name
        ? "dark:!bg-[#c18a65] dark:!text-[#171717] dark:!border-[#c18a65]"
        : ""
    }`;

  return (
    <>
      {/* Mobile Menu Button */}
      <div
        className="sm:hidden fixed top-4 left-4 z-50 text-[#292722] dark:text-[#f5f1e8]"
        onClick={() => setShow(!show)}
      >
        <CiMenuBurger className="text-2xl cursor-pointer" />
      </div>

      {/* Sidebar */}
      <div
        className={`w-64 h-full min-h-screen shadow-lg fixed top-0 left-0 z-40
        bg-gray-50 dark:bg-[#202020]
        text-[#292722] dark:text-[#f5f1e8]
        border-r border-transparent dark:border-[#383838]
        transition-transform duration-300 transform sm:translate-x-0
        ${show ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Mobile Close Button */}
        <div
          className="sm:hidden absolute top-4 right-4 text-xl cursor-pointer text-[#292722] dark:text-[#f5f1e8]"
          onClick={() => setShow(false)}
        >
          <BiSolidLeftArrowAlt className="text-2xl" />
        </div>

        {/* Profile */}
        <div className="text-center pt-10 pb-8">
          {user?.photo?.url ? (
            <img
              className="w-24 h-24 rounded-full mx-auto mb-3 object-cover border-2 border-[#ded8ce] dark:border-[#65503e]"
              src={user.photo.url}
              alt={user?.name || "Profile"}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="w-24 h-24 rounded-full mx-auto mb-3 flex items-center justify-center bg-[#e7ded2] dark:bg-[#40352c] border-2 border-[#ded8ce] dark:border-[#65503e] text-3xl font-semibold text-[#8c6d53] dark:text-[#e8c29f]">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
          )}

          <p className="text-lg font-semibold text-[#292722] dark:text-[#f5f1e8]">
            {user?.name || "User"}
          </p>

          <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
            {profile?.role === "admin" || user?.role === "admin"
              ? "Administrator"
              : "Member"}
          </p>
        </div>

        {/* Navigation */}
        <ul className="space-y-4 mx-4">
          <button
            onClick={() => handleComponents("My Blogs")}
            className={menuClass(
              "My Blogs",
              "bg-green-500 hover:bg-green-700 text-black"
            )}
          >
            MY BLOGS
          </button>

          {(profile?.role === "admin" || user?.role === "admin") && (
            <button
              onClick={() => handleComponents("Feedback Management")}
              className={menuClass(
                "Feedback Management",
                "bg-purple-500 hover:bg-purple-700 text-white"
              )}
            >
              ADMIN FEEDBACK
            </button>
          )}

          <button
            onClick={() => handleComponents("Create Blog")}
            className={menuClass(
              "Create Blog",
              "bg-blue-400 hover:bg-blue-700 text-black"
            )}
          >
            CREATE BLOG
          </button>

          <button
            onClick={() => handleComponents("My Profile")}
            className={menuClass(
              "My Profile",
              "bg-pink-500 hover:bg-pink-700 text-black"
            )}
          >
            MY PROFILE
          </button>

          <button
            onClick={gotoHome}
            className="w-full px-4 py-3 bg-red-500 text-black rounded-lg hover:bg-red-700 transition duration-300 dark:!bg-[#292929] dark:!text-[#d6d0c8] dark:border dark:border-[#3d3d3d] dark:hover:!bg-[#39312b] dark:hover:!text-[#c18a65]"
          >
            HOME
          </button>

          <button
            onClick={handleLogout}
            className="w-full px-4 py-3 bg-yellow-500 text-black rounded-lg hover:bg-yellow-700 transition duration-300 dark:!bg-transparent dark:!text-[#d18b7b] dark:border dark:border-[#70443d] dark:hover:!bg-[#392522]"
          >
            LOGOUT
          </button>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;
