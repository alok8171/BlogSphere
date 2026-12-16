import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function MyBlogs() {
  const [myBlogs, setMyBlogs] = useState([]);
  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:4001/api/blogs/my-blog",
          { withCredentials: true }
        );
        console.log(data);
        setMyBlogs(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchMyBlogs();
  }, []);

  const handleDelete = async (id) => {
    await axios
      .delete(`http://localhost:4001/api/blogs/delete/${id}`, {
        withCredentials: true,
      })
      .then((res) => {
        toast.success(res.data.message || "Blog deleted successfully");
        setMyBlogs((value) => value.filter((blog) => blog._id !== id));
      })
      .catch((error) => {
        toast.error(error.response.message || "Failed to delete blog");
      });
  };
  return (
    <div className="sm:ml-64 min-h-screen">
      <div className="w-full mx-auto my-12 p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
          {myBlogs && myBlogs.length > 0 ? (
            myBlogs.map((element) => (
              <div
                className="bg-white shadow-lg rounded-lg overflow-hidden min-w-0 w-full"
                key={element._id}
              >
                {element?.blogImage && (
                  <img
                    src={element?.blogImage.url}
                    alt="blogImg"
                    className="w-full h-48 object-cover"
                  />
                )}
                 
                 <div className="p-4 bg-white text-gray-900">
  <span className="block text-sm text-gray-600">
    {element.category}
  </span>

  <h4 className="text-xl font-semibold my-2 text-gray-900">
    {element.title}
  </h4>

  <div className="flex flex-row items-center justify-between gap-4 mt-4">
    <Link
      to={`/blog/update/${element._id}`}
      className="inline-flex items-center justify-center text-blue-600 bg-white rounded-md shadow-md px-4 py-2 border border-gray-400 hover:bg-blue-50"
    >
      UPDATE
    </Link>

    <button
      type="button"
      onClick={() => handleDelete(element._id)}
      className="inline-flex items-center justify-center text-red-600 bg-white rounded-md shadow-md px-4 py-2 border border-gray-400 hover:bg-red-50"
    >
      DELETE
    </button>
  </div>
</div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500">
              You have not posted any blog to see!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyBlogs;
