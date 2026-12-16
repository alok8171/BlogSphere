
import React from "react";
import { useAuth } from "../context/AuthProvider";

function MyProfile() {
  const { profile } = useAuth();

  // Supports both direct user object and { user: {...} } format
  const user = profile?.user || profile;

  if (!user || !user.name) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden w-full max-w-md">

        <div className="h-36 bg-gradient-to-r from-blue-500 to-purple-600"></div>

        <div className="flex justify-center -mt-16">
          {user.photo?.url ? (
            <img
              src={user.photo.url}
              alt={user.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-gray-300 border-4 border-white flex items-center justify-center text-4xl font-bold text-gray-700">
              {user.name.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        <div className="px-6 py-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {user.name}
          </h2>

          <span className="inline-block mt-2 px-4 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold capitalize">
            {user.role || "User"}
          </span>

          <div className="mt-6 text-left space-y-4">
            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="font-medium text-gray-800 break-all">
                {user.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="font-medium text-gray-800">
                {user.phone || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Education</p>
              <p className="font-medium text-gray-800">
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
