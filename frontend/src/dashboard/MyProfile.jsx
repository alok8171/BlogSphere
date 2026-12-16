
import React from "react";
import { useAuth } from "../context/AuthProvider";

function MyProfile() {
  const { profile } = useAuth();

  const user = profile?.user || profile;

  if (!user || !user.name) {
    return (
      <div className="sm:ml-64 flex justify-center items-center min-h-screen bg-gray-100 dark:bg-[#171717]">
        <p className="text-gray-500 dark:text-gray-400">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="sm:ml-64 min-h-screen bg-gray-100 dark:bg-[#171717] flex justify-center items-center p-4 transition-colors duration-300">

      <div className="bg-white dark:bg-[#242424] border border-transparent dark:border-[#3b3b3b] shadow-xl rounded-2xl overflow-hidden w-full max-w-md transition-colors duration-300">

        {/* Profile Header */}
        <div className="h-36 bg-gradient-to-r from-blue-500 to-purple-600 dark:from-[#49372b] dark:to-[#25201c]"></div>

        {/* Profile Image */}
        <div className="flex justify-center -mt-16">
          {user.photo?.url ? (
            <img
              src={user.photo.url}
              alt={user.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-[#242424] shadow-md"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-gray-300 dark:bg-[#40352c] border-4 border-white dark:border-[#242424] flex items-center justify-center text-4xl font-bold text-gray-700 dark:text-[#e8c29f]">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Profile Details */}
        <div className="px-6 py-6 text-center">

          <h2 className="text-2xl font-bold text-gray-800 dark:text-[#f5f1e8]">
            {user.name}
          </h2>

          <span className="inline-block mt-2 px-4 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-[#3b3028] dark:text-[#d6a47f] text-sm font-semibold capitalize">
            {user.role || "User"}
          </span>

          <div className="mt-6 text-left space-y-4">

            <div className="border-b border-gray-100 dark:border-[#393939] pb-3">
              <p className="text-sm text-gray-500 dark:text-[#a69c91]">
                Email Address
              </p>
              <p className="font-medium text-gray-800 dark:text-[#e5ddd3] break-all">
                {user.email || "Not available"}
              </p>
            </div>

            <div className="border-b border-gray-100 dark:border-[#393939] pb-3">
              <p className="text-sm text-gray-500 dark:text-[#a69c91]">
                Phone Number
              </p>
              <p className="font-medium text-gray-800 dark:text-[#e5ddd3]">
                {user.phone || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-[#a69c91]">
                Education
              </p>
              <p className="font-medium text-gray-800 dark:text-[#e5ddd3]">
                {user.education || "Not available"}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
