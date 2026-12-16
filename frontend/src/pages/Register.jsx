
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
        "http://localhost:4001/api/users/register",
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

      const message =
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again.";

      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg border border-slate-100 p-7 sm:p-9">

        {/* Brand */}
        <Link to="/" className="block text-center mb-8">
          <span className="text-3xl font-bold tracking-tight text-slate-900">
            Blog<span className="text-sky-500">Sphere</span>
          </span>
          <p className="text-xs text-slate-400 tracking-widest mt-1">
            STORIES BEYOND LIMITS
          </p>
        </Link>

        <form onSubmit={handleRegister}>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">
            Create Your Account
          </h1>
          <p className="text-sm text-slate-500 mb-7">
            Join BlogSphere and start sharing your stories.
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

          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
            />
          </div>

          <div className="mb-4">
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

          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Phone Number
            </label>
            <input
              type="number"
              required
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
            />
          </div>

          <label className="block text-sm font-medium text-slate-700 mb-2">
            Education
          </label>
          <select
            required
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            className="w-full p-3 mb-5 border border-slate-200 rounded-lg bg-white outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition"
          >
            <option value="">Select Your Education</option>
            <option value="BCA ">BCA</option>
            <option value="MCA ">MCA</option>
            <option value="MBA ">MBA</option>
            <option value="BBA ">BBA</option>
          </select>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-3">
              Profile Photo
            </label>

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                {photoPreview ? (
                  <img
                    src={photoPreview}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sky-500 text-2xl font-bold">
                    +
                  </span>
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                onChange={changePhotoHandler}
                className="w-full text-sm p-2 border border-slate-200 rounded-lg file:mr-3 file:border-0 file:bg-sky-50 file:text-sky-700 file:px-3 file:py-2 file:rounded-md"
              />
            </div>
          </div>

          <p className="text-center text-sm text-slate-600 mb-6">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-sky-600 font-semibold hover:text-sky-700"
            >
              Login Now
            </Link>
          </p>

          <button
            type="submit"
            className="w-full p-3 bg-sky-500 hover:bg-sky-600 duration-300 rounded-lg text-white font-semibold shadow-sm"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
