
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function FeedbackManagement() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const fetchFeedbacks = async () => {
    try {
      const { data } = await axios.get(
        "https://blogsphere-a780.onrender.com/api/interactions/admin/feedback",
        { withCredentials: true }
      );

      setFeedbacks(data.feedbacks || []);
    } catch (error) {
      console.error("Fetch Feedback Error:", error);
      toast.error(
        error.response?.data?.message || "Unable to fetch feedback"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleDelete = async (feedbackId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this feedback?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(feedbackId);

      const { data } = await axios.delete(
        `https://blogsphere-a780.onrender.com/api/interactions/admin/feedback/${feedbackId}`,
        { withCredentials: true }
      );

      toast.success(data.message || "Feedback deleted");

      setFeedbacks((prev) =>
        prev.filter((item) => item._id !== feedbackId)
      );
    } catch (error) {
      console.error("Delete Feedback Error:", error);
      toast.error(
        error.response?.data?.message || "Unable to delete feedback"
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="sm:ml-64 min-h-screen flex justify-center items-center bg-gray-100 dark:bg-[#171717]">
        <p className="text-gray-500 dark:text-gray-400">
          Loading feedback...
        </p>
      </div>
    );
  }

  return (
    <div className="sm:ml-64 min-h-screen bg-gray-100 dark:bg-[#171717] p-5 sm:p-8 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-[#f5f1e8]">
              Feedback Management
            </h1>

            <p className="text-gray-500 dark:text-[#aaa198] mt-2">
              Manage private feedback submitted by users.
            </p>
          </div>

          <span className="bg-purple-100 text-purple-700 dark:bg-[#3b3028] dark:text-[#d6a47f] px-4 py-2 rounded-lg font-semibold">
            Total: {feedbacks.length}
          </span>
        </div>

        {/* Empty State */}
        {feedbacks.length === 0 ? (
          <div className="bg-white dark:bg-[#242424] border border-gray-200 dark:border-[#3b3b3b] rounded-xl shadow p-10 text-center">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-[#f5f1e8]">
              No Feedback Found
            </h2>

            <p className="text-gray-500 dark:text-[#aaa198] mt-2">
              User feedback will appear here.
            </p>
          </div>
        ) : (

          /* Feedback Cards */
          <div className="space-y-5">
            {feedbacks.map((feedback) => (
              <div
                key={feedback._id}
                className="bg-white dark:bg-[#242424] rounded-xl shadow-md p-5 border border-gray-200 dark:border-[#3b3b3b] transition-colors duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">

                  <div>
                    <h2 className="text-lg font-bold text-gray-800 dark:text-[#f5f1e8]">
                      {feedback.blog?.title || "Blog unavailable"}
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-[#aaa198] mt-1">
                      Category: {feedback.blog?.category || "N/A"}
                    </p>
                  </div>

                  <button
                    onClick={() => handleDelete(feedback._id)}
                    disabled={deletingId === feedback._id}
                    className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition dark:bg-transparent dark:text-[#d18b7b] dark:border dark:border-[#70443d] dark:hover:bg-[#392522] dark:disabled:opacity-50"
                  >
                    {deletingId === feedback._id
                      ? "Deleting..."
                      : "Delete"}
                  </button>
                </div>

                {/* Feedback Message */}
                <div className="mt-4 bg-purple-50 border-l-4 border-purple-500 p-4 rounded dark:bg-[#302820] dark:border-[#a47758]">
                  <p className="text-gray-700 dark:text-[#e5ddd3] leading-relaxed">
                    {feedback.message}
                  </p>
                </div>

                {/* User Information */}
                <div className="mt-4 flex flex-col sm:flex-row sm:justify-between gap-2 text-sm text-gray-500 dark:text-[#aaa198]">

                  <div>
                    <p>
                      <strong className="text-gray-700 dark:text-[#d6a47f]">
                        Submitted by:
                      </strong>{" "}
                      {feedback.user?.name ||
                        feedback.userName ||
                        "Anonymous"}
                    </p>

                    <p>
                      <strong className="text-gray-700 dark:text-[#d6a47f]">
                        Email:
                      </strong>{" "}
                      {feedback.user?.email || "N/A"}
                    </p>
                  </div>

                  <p>
                    {feedback.createdAt
                      ? new Date(feedback.createdAt).toLocaleString()
                      : ""}
                  </p>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default FeedbackManagement;
