
import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function MyBlogs() {
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get(
          "https://blogsphere-a780.onrender.com/api/blogs/my-blog",
          { withCredentials: true }
        );

        setMyBlogs(data);
      } catch (error) {
        console.error(error);
        toast.error("Unable to fetch your blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchMyBlogs();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const { data } = await axios.delete(
        `https://blogsphere-a780.onrender.com/api/blogs/delete/${id}`,
        { withCredentials: true }
      );

      toast.success(data.message || "Blog deleted successfully");

      setMyBlogs((prev) =>
        prev.filter((blog) => blog._id !== id)
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete blog"
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="sm:ml-64 min-h-screen bg-[#f5f2ec] dark:bg-[#171717] flex justify-center items-center">
        <p className="text-gray-600 dark:text-gray-300">
          Loading your blogs...
        </p>
      </div>
    );
  }

  return (
    <div className="sm:ml-64 min-h-screen bg-[#f5f2ec] dark:bg-[#171717] text-[#292722] dark:text-[#f5f1e8] transition-colors duration-300">
      <div className="w-full mx-auto px-4 py-12">

          <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-3 sm:gap-5">

          {myBlogs.length > 0 ? (
            myBlogs.map((element) => (
              <div
                key={element._id}
                className="bg-white dark:bg-[#242424] border border-[#e5dfd5] dark:border-[#3b3b3b] rounded-lg overflow-hidden min-w-0 w-full shadow-sm dark:shadow-black/20 transition-colors duration-300"
              >
                {element?.blogImage?.url && (
                  <img
                    src={element.blogImage.url}
                    alt={element.title}
                    className="w-full h-48 object-cover"
                  />
                )}

                <div className="p-4 bg-white dark:bg-[#242424]">

                  <span className="block text-sm text-[#9b704f] dark:text-[#c18a65]">
                    {element.category}
                  </span>

                  <h4 className="text-xl font-semibold my-2 text-[#292722] dark:text-[#f5f1e8]">
                    {element.title}
                  </h4>

                  <div className="flex items-center justify-between gap-4 mt-5">

                    <Link
                      to={`/blog/update/${element._id}`}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-md border border-[#a47758] text-[#966d4e] hover:bg-[#f5f2ec] transition duration-200 dark:border-[#8b654b] dark:text-[#d6a47f] dark:hover:bg-[#3b3028]"
                    >
                      UPDATE
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(element._id)}
                      disabled={deletingId === element._id}
                      className="inline-flex items-center justify-center px-4 py-2 rounded-md border border-[#a66b60] text-[#b45f54] hover:bg-[#fdf0ed] disabled:opacity-50 transition duration-200 dark:border-[#70443d] dark:text-[#d18b7b] dark:hover:bg-[#392522]"
                    >
                      {deletingId === element._id
                        ? "DELETING..."
                        : "DELETE"}
                    </button>

                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <h2 className="text-xl font-semibold text-[#292722] dark:text-[#f5f1e8]">
                No Blogs Yet
              </h2>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                You have not posted any blog yet.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default MyBlogs;
