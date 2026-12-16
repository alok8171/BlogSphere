
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";

function CreateBlog() {
  const { setBlogs } = useAuth();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [about, setAbout] = useState("");
  const [topic, setTopic] = useState("");
  const [blogImage, setBlogImage] = useState(null);
  const [blogImagePreview, setBlogImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiAction, setAiAction] = useState("");
  const [aiResult, setAiResult] = useState("");

  const changePhotoHandler = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG and WEBP images are allowed");
      e.target.value = "";
      return;
    }

    setBlogImage(file);
    setBlogImagePreview(URL.createObjectURL(file));
  };

  const handleAIWriting = async (action) => {
    if (!category) {
      toast.error("Please select a category first");
      return;
    }

    if (action === "generate" && !topic.trim()) {
      toast.error("Please enter a blog topic");
      return;
    }

    if (action !== "generate" && !about.trim()) {
      toast.error("Please write some content first");
      return;
    }

    try {
      setAiLoading(true);
      setAiAction(action);
      setAiResult("");

      const { data } = await axios.post(
        "https://blogsphere-a780.onrender.com/api/ai/writing",
        {
          action,
          topic,
          category,
          content: about,
        },
        { withCredentials: true }
      );

      if (!data.result) {
        toast.error("AI did not return any content");
        return;
      }

      if (action === "generate" || action === "improve" || action === "grammar") {
        setAbout(data.result.trim());
      } else {
        setAiResult(data.result.trim());
      }

      toast.success("AI assistance completed successfully");
    } catch (error) {
      console.error("AI Writing Error:", error);

      toast.error(
        error.response?.data?.message ||
          "AI request failed. Please try again."
      );
    } finally {
      setAiLoading(false);
      setAiAction("");
    }
  };

  const handleCreateBlog = async (e) => {
    e.preventDefault();

    if (!title.trim() || !category || !about.trim() || !blogImage) {
      toast.error("Please fill all fields and select an image");
      return;
    }

    if (about.trim().length < 200) {
      toast.error("About must contain at least 200 characters");
      return;
    }

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("category", category);
    formData.append("about", about.trim());
    formData.append("blogImage", blogImage);

    try {
      setLoading(true);

      const { data } = await axios.post(
        "https://blogsphere-a780.onrender.com/api/blogs/create",
        formData,
        { withCredentials: true }
      );

      if (data.blog) {
        setBlogs((previousBlogs) => [
          data.blog,
          ...(previousBlogs || []),
        ]);
      }

      toast.success(data.message || "Blog created successfully");

      setTitle("");
      setCategory("");
      setAbout("");
      setTopic("");
      setBlogImage(null);
      setBlogImagePreview("");
      setAiResult("");

      e.target.reset();
    } catch (error) {
      console.error("Create Blog Error:", error);

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Unable to create blog. Please try again.";

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="create-blog-page min-h-screen py-10">
      <div className="create-blog-card max-w-4xl mx-auto p-6 border rounded-lg shadow-lg">
        <h3 className="text-2xl font-semibold mb-3">Create Blog</h3>

        <p className="text-gray-500 mb-8">
          Create your blog with the help of AI Writing Assistant.
        </p>

        <form onSubmit={handleCreateBlog} className="space-y-6">
        
        
{/* Category */}
<div className="space-y-2">
  <label className="block text-lg font-semibold">
    Category
  </label>

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    required
    className="w-full px-3 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
  >
    <option value="">Select Category</option>
    <option value="Technology">Technology</option>
    <option value="Artificial Intelligence">Artificial Intelligence</option>
    <option value="Business & Startups">Business & Startups</option>
    <option value="Finance">Finance</option>
    <option value="Education">Education</option>
    <option value="Science">Science</option>
    <option value="Sports">Sports</option>
    <option value="Entertainment">Entertainment</option>
    <option value="Politics">Politics</option>
    <option value="National News">National News</option>
    <option value="International News">International News</option>
    <option value="Health & Fitness">Health & Fitness</option>
    <option value="Travel">Travel</option>
    <option value="Environment">Environment</option>
    <option value="Lifestyle">Lifestyle</option>
  </select>
</div>


          {/* AI Writing Assistant */}
          <div className="create-blog-ai border border-purple-200 bg-purple-50 rounded-lg p-5 space-y-4">
            <div>
              <h4 className="text-xl font-semibold text-purple-800">
                ✨ AI Writing Assistant
              </h4>
              <p className="text-sm text-gray-600 mt-1">
                Generate and improve your blog content using AI.
              </p>
            </div>

            {/* Generate Blog */}
            <div className="space-y-2">
              <label className="block font-medium">
                Generate Blog from Topic
              </label>

              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                maxLength={200}
                placeholder="Example: Future of Artificial Intelligence"
                className="w-full px-3 py-2 border border-gray-300 rounded-md outline-none"
              />

              <button
                type="button"
                onClick={() => handleAIWriting("generate")}
                disabled={aiLoading}
                className="w-full sm:w-auto px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md disabled:opacity-60"
              >
                {aiLoading && aiAction === "generate"
                  ? "Generating..."
                  : "✨ Generate Blog"}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleAIWriting("improve")}
                disabled={aiLoading}
                className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md disabled:opacity-60"
              >
                {aiLoading && aiAction === "improve"
                  ? "Improving..."
                  : "✍️ Improve Writing"}
              </button>

              <button
                type="button"
                onClick={() => handleAIWriting("grammar")}
                disabled={aiLoading}
                className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-md disabled:opacity-60"
              >
                {aiLoading && aiAction === "grammar"
                  ? "Correcting..."
                  : "✓ Fix Grammar"}
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleAIWriting("title")}
              disabled={aiLoading}
              className="w-full px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-md disabled:opacity-60"
            >
              {aiLoading && aiAction === "title"
                ? "Generating Suggestions..."
                : "💡 Generate Title + Description"}
            </button>

            {/* AI Title and Description Result */}
            {aiResult && (
              <div className="bg-white border border-purple-200 rounded-md p-4">
                <h5 className="font-semibold text-purple-800 mb-2">
                  AI Suggestions
                </h5>

                <p className="text-gray-700 whitespace-pre-wrap">
                  {aiResult}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setTitle(aiResult.split("\n")[0].replace(/^#+\s*/, "").trim());
                    toast.success("First suggestion added to title");
                  }}
                  className="mt-3 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md"
                >
                  Use First Line as Title
                </button>
              </div>
            )}
          </div>

          {/* Title */}
          <div className="space-y-2">
            <label className="block text-lg">Title</label>

            <input
              type="text"
              placeholder="Enter your blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-400 rounded-md outline-none"
            />
          </div>

          {/* Blog Image */}
          <div className="space-y-2">
            <label className="block text-lg">Blog Image</label>

            <div className="flex items-center justify-center">
              <img
                src={blogImagePreview || "/imgPL.webp"}
                alt="Blog preview"
                className="w-full max-w-sm h-auto rounded-md object-cover"
              />
            </div>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={changePhotoHandler}
              required
              className="w-full px-3 py-2 border border-gray-400 rounded-md outline-none"
            />
          </div>

          {/* Blog Content */}
          <div className="space-y-2">
            <label className="block text-lg">About</label>

            <textarea
              rows="10"
              placeholder="Write at least 200 characters about your blog"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              required
              minLength={200}
              className="w-full px-3 py-2 border border-gray-400 rounded-md outline-none"
            />

            <p className="text-sm text-gray-500">
              {about.length}/200 minimum characters
            </p>
          </div>

          {/* Publish */}
          <button
            type="submit"
            disabled={loading || aiLoading}
            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-md transition-colors duration-200"
          >
            {loading ? "Publishing..." : "Post Blog"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateBlog;
