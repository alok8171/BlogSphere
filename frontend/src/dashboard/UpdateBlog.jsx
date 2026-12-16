
import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

function UpdateBlog() {
  const navigateTo = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [about, setAbout] = useState("");
  const [blogImage, setBlogImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [blogImagePreview, setBlogImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const categories = [
    "Technology",
    "Artificial Intelligence",
    "Business & Startups",
    "Finance",
    "Education",
    "Science",
    "Sports",
    "Entertainment",
    "Politics",
    "National News",
    "International News",
    "Health & Fitness",
    "Travel",
    "Environment",
    "Lifestyle",
    // Preserve existing categories
    "Business",
    "Coding",
    "Devotion",
  ];

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(
          `https://blogsphere-a780.onrender.com/api/blogs/single-blog/${id}`,
          { withCredentials: true }
        );

        setTitle(data?.title || "");
        setCategory(data?.category || "");
        setAbout(data?.about || "");
        setExistingImage(data?.blogImage?.url || "");
      } catch (error) {
        console.error(error);
        toast.error(
          error.response?.data?.message || "Unable to load blog"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const changePhotoHandler = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image");
      return;
    }

    setBlogImage(file);

    const reader = new FileReader();

    reader.onload = () => {
      setBlogImagePreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!title.trim() || !category || !about.trim()) {
      toast.error("Please fill all required fields");
      return;
    }

    if (about.trim().length < 200) {
      toast.error("Blog content must contain at least 200 characters");
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("category", category);
    formData.append("about", about);

    if (blogImage instanceof File) {
      formData.append("blogImage", blogImage);
    }

    try {
      setUpdating(true);

      const { data } = await axios.put(
        `https://blogsphere-a780.onrender.com/api/blogs/update/${id}`,
        formData,
        {
          withCredentials: true,
        }
      );

      toast.success(data.message || "Blog updated successfully");
      navigateTo("/");
    } catch (error) {
      console.error(error);

      toast.error(
        error.response?.data?.message || "Failed to update blog"
      );
    } finally {
      setUpdating(false);
    }
  };

  const inputClass =
    "w-full p-3 rounded-md border border-[#ded8ce] bg-white text-[#292722] placeholder:text-gray-400 outline-none focus:border-[#a47758] transition dark:bg-[#252525] dark:text-[#f5f1e8] dark:border-[#45403a] dark:placeholder:text-gray-500 dark:focus:border-[#c18a65]";

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f2ec] dark:bg-[#171717] flex items-center justify-center">
        <p className="text-gray-600 dark:text-gray-300">
          Loading blog...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f2ec] dark:bg-[#171717] text-[#292722] dark:text-[#f5f1e8] px-4 py-12 transition-colors duration-300">

      <section className="max-w-3xl mx-auto bg-white dark:bg-[#222222] border border-[#e5dfd5] dark:border-[#383838] rounded-lg shadow-sm p-5 sm:p-8">

        <div className="mb-8 border-b border-[#e5dfd5] dark:border-[#383838] pb-5">
          <p className="text-xs tracking-[3px] font-semibold text-[#9b704f] dark:text-[#c18a65] mb-3">
            THE BLOGSPHERE JOURNAL
          </p>

          <h3 className="text-3xl font-semibold font-serif">
            Update Blog
          </h3>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Edit your story and keep your content up to date.
          </p>
        </div>

        <form onSubmit={handleUpdate}>

          {/* Category */}
          <div className="mb-5">
            <label className="block mb-2 font-semibold">
              Category
            </label>

            <select
              className={inputClass}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select Category</option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Title */}
          <div className="mb-5">
            <label className="block mb-2 font-semibold">
              Blog Title
            </label>

            <input
              type="text"
              placeholder="Enter your blog title"
              className={inputClass}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Image */}
          <div className="mb-5">
            <label className="block mb-3 font-semibold">
              Blog Image
            </label>

            <div className="overflow-hidden rounded-md border border-[#ded8ce] dark:border-[#45403a] bg-[#f5f2ec] dark:bg-[#252525]">
              <img
                src={
                  blogImagePreview ||
                  existingImage ||
                  "/imgPL.webp"
                }
                alt="Blog Preview"
                className="w-full h-56 sm:h-80 object-cover"
              />
            </div>

            <label className="block mt-4 mb-2 text-sm text-gray-600 dark:text-gray-400">
              Choose a new image (optional)
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={changePhotoHandler}
              className="w-full p-2 rounded-md border border-[#ded8ce] bg-white text-sm text-gray-700 dark:bg-[#252525] dark:text-gray-300 dark:border-[#45403a] file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-[#eeeae2] file:text-[#75543d] dark:file:bg-[#40352c] dark:file:text-[#e5c1a4] cursor-pointer"
            />
          </div>

          {/* About */}
          <div className="mb-6">
            <label className="block mb-2 font-semibold">
              About Your Blog
            </label>

            <textarea
              rows="10"
              className={`${inputClass} resize-y leading-7`}
              placeholder="Write something about your blog (at least 200 characters)..."
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              required
            />

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-right">
              {about.length} characters
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={updating}
            className="w-full py-3 px-5 rounded-md bg-[#a47758] hover:bg-[#8e6549] text-white font-semibold transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed dark:bg-[#c18a65] dark:hover:bg-[#d5a17c] dark:text-[#171717]"
          >
            {updating ? "UPDATING..." : "UPDATE BLOG"}
          </button>

        </form>
      </section>
    </div>
  );
}

export default UpdateBlog;
