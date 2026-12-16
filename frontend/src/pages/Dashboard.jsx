
import React, { useState } from "react";
import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthProvider";
import Sidebar from "../dashboard/Sidebar";
import MyProfile from "../dashboard/MyProfile";
import MyBlogs from "../dashboard/MyBlogs";
import CreateBlog from "../dashboard/CreateBlog";
import FeedbackManagement from "../dashboard/FeedbackManagement";

function Dashboard() {
  const { profile, isAuthenticated, authLoading } = useAuth();

  const [component, setComponent] = useState("My Blogs");

  // Authentication loading
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f2ec] dark:bg-[#171717] transition-colors duration-300">
        <p className="text-[#8c6d53] dark:text-[#c18a65] text-lg">
          Loading Dashboard...
        </p>
      </div>
    );
  }

  // Protect dashboard
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Dashboard content
  const renderComponent = () => {
    switch (component) {
      case "My Profile":
        return <MyProfile />;

      case "Create Blog":
        return <CreateBlog />;

      case "Feedback Management":
        return profile?.role === "admin" ? (
          <FeedbackManagement />
        ) : (
          <MyBlogs />
        );

      case "My Blogs":
      default:
        return <MyBlogs />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f2ec] dark:bg-[#171717] transition-colors duration-300">
      <Sidebar
        component={component}
        setComponent={setComponent}
      />

      <main className="min-h-screen">
        {renderComponent()}
      </main>
    </div>
  );
}

export default Dashboard;
