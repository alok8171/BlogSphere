import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [blogs, setBlogs] = useState();
  const [profile, setProfile] = useState();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
  try {
    const { data } = await axios.get(
      "https://blogsphere-a780.onrender.com/api/users/my-profile",
      {
        withCredentials: true,
      }
    );

    setProfile(data.user);
    setIsAuthenticated(true);
  } catch (error) {
    console.log("Profile fetch error:", error.response?.data || error.message);
  } finally {
    setAuthLoading(false);
  }
};
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get(
          "https://blogsphere-a780.onrender.com/api/blogs/all-blogs",
          { withCredentials: true }
        );
        console.log(data);
        setBlogs(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchBlogs();
    fetchProfile();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        blogs,
        setBlogs,
        profile,
        setProfile,
        isAuthenticated,
        setIsAuthenticated,
        authLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
