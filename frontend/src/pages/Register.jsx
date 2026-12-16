import { API_URL } from "../config";

import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

function Register() {
  const { setIsAuthenticated, setProfile } = useAuth();
  const navigateTo = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [education, setEducation] = useState("");
  const [photo, setPhoto] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");

  const changePhotoHandler = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPhoto(file);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => setPhotoPreview(reader.result);
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("role", role);
    formData.append("education", education);
    formData.append("photo", photo);

    try {
      const { data } = await axios.post(
        `${API_URL}/api/users/register`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      localStorage.setItem("jwt", data.token);
      toast.success(data.message || "User registered successfully");

      setProfile(data.user);
      setIsAuthenticated(true);

      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setRole("");
      setEducation("");
      setPhoto("");
      setPhotoPreview("");

      navigateTo("/");
    } catch (error) {
      console.error("Registration Error:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again."
      );
    }
  };

  const inputClass =
    "w-full px-4 py-3 bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-lg outline-none focus:border-[#b58a6b] focus:ring-2 focus:ring-[#b58a6b]/20 transition";

  const labelClass =
    "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f5f3ef] dark:bg-[#171717] px-4 py-10">
      <div className="w-full max-w-lg bg-white dark:bg-[#242424] rounded-xl shadow-lg border border-slate-200 dark:border-[#3b3b3b] p-6 sm:p-9">

        {/* Brand */}
        <Link to="/" className="block text-center mb-9">
          <span className="text-3xl font-bold tracking-tight text-slate-900 dark:text-[#f5f1e8]">
            Blog<span className="text-[#b58a6b]">Sphere</span>
          </span>
          <p className="text-xs text-slate-500 dark:text-gray-400 tracking-[0.2em] mt-2">
            STORIES BEYOND LIMITS
          </p>
        </Link>

        <form onSubmit={handleRegister}>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-[#f5f1e8] mb-2">
            Create Your Account
          </h1>

          <p className="text-sm text-slate-500 dark:text-gray-400 mb-7">
            Join BlogSphere and start sharing your stories.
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

          {/* Name */}
          <div className="mb-4">
            <label className={labelClass}>Full Name</label>
            <input
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Email */}
          <div className="mb-4">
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

          {/* Phone */}
          <div className="mb-4">
            <label className={labelClass}>Phone Number</label>
            <input
              type="tel"
              required
              autoComplete="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className={labelClass}>Password</label>
            <input
              type="password"
              required
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Education */}
          <div className="mb-5">
            <label className={labelClass}>Education</label>

            <select
              required
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              style={{ colorScheme: "light" }}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="" className="bg-white text-slate-900">
                Select Your Education
              </option>
              <option value="BCA " className="bg-white text-slate-900">
                BCA
              </option>
              <option value="MCA " className="bg-white text-slate-900">
                MCA
              </option>
              <option value="MBA " className="bg-white text-slate-900">
                MBA
              </option>
              <option value="BBA " className="bg-white text-slate-900">
                BBA
              </option>
            </select>
          </div>

          {/* Profile Photo */}
          <div className="mb-6">
            <label className={labelClass}>Profile Photo</label>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-[#f5f0e9] border border-[#e2d5c8] flex items-center justify-center shrink-0">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[#a47758] text-3xl font-semibold">
                    +
                  </span>
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={changePhotoHandler}
                className="w-full min-w-0 text-sm text-slate-600 border border-slate-300 rounded-lg p-2 file:mr-3 file:border-0 file:bg-[#f5f0e9] file:text-[#805638] file:px-3 file:py-2 file:rounded-md file:cursor-pointer"
              />
            </div>
          </div>

          {/* Login Link */}
          <p className="text-center text-sm text-slate-600 dark:text-gray-400 mb-6">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-[#a47758] font-semibold hover:text-[#805638] dark:hover:text-[#d6a47f]"
            >
              Login Now
            </Link>
          </p>

          <button
            type="submit"
            className="w-full p-3 bg-[#292722] hover:bg-[#a47758] dark:bg-[#b58a6b] dark:hover:bg-[#c49a7c] rounded-lg text-white font-semibold transition duration-300"
          >
            Create Account
          </button>
        </form>
      </div>
    </main>
  );
}

export default Register;
