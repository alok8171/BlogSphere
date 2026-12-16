import { API_URL } from "../config";

import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const API = `${API_URL}/api`;

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { profile, isAuthenticated, authLoading } = useAuth();

  const [blogs, setblogs] = useState({});
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);

  const [recommendations, setRecommendations] = useState([]);
  const [recommendationLoading, setRecommendationLoading] = useState(false);

  // Like states
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  // Comment states
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [commentLoading, setCommentLoading] = useState(false);

  // Feedback states
  const [feedback, setFeedback] = useState("");
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  useEffect(() => {
    let isActive = true;

    const fetchblogs = async () => {
      try {
        const { data } = await axios.get(
          `${API}/blogs/single-blog/${id}`,
          { withCredentials: true }
        );

        if (isActive) {
          setblogs(data);
        }
      } catch (error) {
        console.error("Fetch Blog Error:", error);
        if (isActive) toast.error("Unable to load blog");
      }
    };



    const fetchRecommendations = async () => {
      try {
        setRecommendationLoading(true);

        const { data } = await axios.get(
          `${API}/blogs/related/${id}`,
          { withCredentials: true }
        );

        if (isActive) {
          setRecommendations(data.recommendations || []);
        }
      } catch (error) {
        console.error("Recommendations Error:", error);

        if (isActive) {
          setRecommendations([]);
        }
      } finally {
        if (isActive) {
          setRecommendationLoading(false);
        }
      }
    };


    setblogs({});
    setSummary("");
    setChat([]);
    setQuestion("");
    setRecommendations([]);

    fetchblogs();
    fetchRecommendations();

    return () => {
      isActive = false;
    };
  }, [id]);

  // Fetch public comments and the logged-in user's like status
  useEffect(() => {
    if (authLoading) return;

    let isActive = true;

    const fetchInteractions = async () => {
      try {
        const { data } = await axios.get(
          `${API}/interactions/comments/${id}`,
          { withCredentials: true }
        );
        if (isActive) setComments(data.comments || []);
      } catch (error) {
        console.error("Comments Error:", error);
      }

      if (isAuthenticated) {
        try {
          const { data } = await axios.get(
            `${API}/interactions/likes/${id}`,
            { withCredentials: true }
          );
          if (isActive) {
            setLiked(data.liked);
            setLikesCount(data.likesCount);
          }
        } catch (error) {
          console.error("Like Details Error:", error);
        }
      } else if (isActive) {
        setLiked(false);
        setLikesCount(0);
      }
    };

    fetchInteractions();

    return () => {
      isActive = false;
    };
  }, [id, isAuthenticated, authLoading]);

  const handleSummarize = async () => {
    try {
      setLoading(true);
      setSummary("");

      const { data } = await axios.post(
        `${API}/ai/summarize/${id}`,
        {},
        { withCredentials: true }
      );

      setSummary(data.summary);
      toast.success("Summary generated!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to generate summary"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAskAI = async (customQuestion) => {
    const userQuestion = (customQuestion ?? question).trim();

    if (!userQuestion || chatLoading) return;

    setChat((previous) => [
      ...previous,
      { role: "user", text: userQuestion },
    ]);

    setQuestion("");
    setChatLoading(true);

    try {
      const { data } = await axios.post(
        `${API}/ai/ask/${id}`,
        { question: userQuestion },
        { withCredentials: true }
      );

      setChat((previous) => [
        ...previous,
        { role: "ai", text: data.answer },
      ]);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "AI assistant failed"
      );

      setChat((previous) => [
        ...previous,
        {
          role: "ai",
          text: "Sorry, I couldn't answer that. Please try again.",
        },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  const suggestions = [
    "Explain this blog in simple language.",
    "What are the key takeaways?",
    "Give me a real-world example.",
  ];
   // Fetch Like Details
const fetchLikeDetails = async () => {
  if (!isAuthenticated) return;

  try {
    const { data } = await axios.get(
      `${API}/interactions/likes/${id}`,
      { withCredentials: true }
    );

    setLiked(data.liked);
    setLikesCount(data.likesCount);
  } catch (error) {
    console.error("Like Details Error:", error);
  }
};

// Fetch Comments
const fetchComments = async () => {
  try {
    const { data } = await axios.get(
      `${API}/interactions/comments/${id}`,
      { withCredentials: true }
    );

    setComments(data.comments || []);
  } catch (error) {
    console.error("Comments Error:", error);
  }
};

// Like / Unlike
const handleLike = async () => {
  if (!isAuthenticated) {
    toast.error("Please login to like this blog");
    navigate("/login");
    return;
  }

  try {
    const { data } = await axios.post(
      `${API}/interactions/like/${id}`,
      {},
      { withCredentials: true }
    );

    setLiked(data.liked);
    setLikesCount(data.likesCount);
  } catch (error) {
    toast.error(error.response?.data?.message || "Unable to like blog");
  }
};

// Add Comment
const handleAddComment = async (event) => {
  event.preventDefault();

  if (!isAuthenticated) {
    toast.error("Please login to comment");
    navigate("/login");
    return;
  }

  if (!commentText.trim()) {
    toast.error("Please write a comment");
    return;
  }

  try {
    setCommentLoading(true);

    await axios.post(
      `${API}/interactions/comment/${id}`,
      { content: commentText },
      { withCredentials: true }
    );

    setCommentText("");
    toast.success("Comment added!");
    fetchComments();
  } catch (error) {
    toast.error(error.response?.data?.message || "Unable to add comment");
  } finally {
    setCommentLoading(false);
  }
};

// Delete Comment
const handleDeleteComment = async (commentId) => {
  try {
    await axios.delete(
      `${API}/interactions/comment/${commentId}`,
      { withCredentials: true }
    );

    setComments((previous) =>
      previous.filter((comment) => comment._id !== commentId)
    );

    toast.success("Comment deleted");
  } catch (error) {
    toast.error(error.response?.data?.message || "Unable to delete comment");
  }
};

// Submit Private Feedback
const handleFeedback = async (event) => {
  event.preventDefault();

  if (!isAuthenticated) {
    toast.error("Please login to submit feedback");
    navigate("/login");
    return;
  }

  if (!feedback.trim()) {
    toast.error("Please write your feedback");
    return;
  }

  try {
    setFeedbackLoading(true);

    await axios.post(
      `${API}/interactions/feedback/${id}`,
      { message: feedback },
      { withCredentials: true }
    );

    setFeedback("");
    toast.success("Thank you for your feedback!");
  } catch (error) {
    toast.error(error.response?.data?.message || "Unable to submit feedback");
  } finally {
    setFeedbackLoading(false);
  }
};


  return (
    <main className="container mx-auto p-4">
      {blogs?._id && (
        <section className="max-w-6xl mx-auto py-6">

        
{/* BLOG DETAILS */}
<div className="mb-10">

  {/* Category */}
  <p className="text-sm font-bold uppercase tracking-wider text-amber-800 mb-4">
    {blogs.category}
  </p>

  {/* Title */}
  <h1 className="text-3xl md:text-5xl font-semibold leading-tight mb-6">
    {blogs.title}
  </h1>

  {/* Author */}
  <div className="flex items-center gap-3 mb-8">
    {blogs.adminPhoto && (
      <img
        src={blogs.adminPhoto}
        alt="Author"
        className="w-11 h-11 rounded-full object-cover"
      />
    )}

    <div>
      <p className="font-semibold text-gray-800">
        {blogs.adminName}
      </p>
      <p className="text-xs text-gray-500">
        BlogSphere Editorial
      </p>
    </div>
  </div>
     
     {/* Featured Image */}
{blogs.blogImage?.url && (
  <div className="mb-8 max-w-5xl mx-auto">
    <img
      src={blogs.blogImage.url}
      alt={blogs.title}
      className="w-full h-[300px] md:h-[380px] lg:h-[420px] object-cover rounded-md"
    />
  </div>
)}

  {/* Article Content */}
  <article className="max-w-3xl mx-auto">

    {blogs.about
      ?.split(/\n\s*\n/)
      .map((paragraph, index) => {
        const text = paragraph.trim();
        if (!text) return null;

        const cleanText = text
          .replace(/^#{1,3}\s*/, "")
          .replace(/\*\*/g, "");

        const isHeading =
          text.length < 65 &&
          !/[.!]$/.test(text) &&
          (
            /^#{1,3}\s/.test(text) ||
            /^\d+\.\s/.test(text) ||
            !/[,;:]/.test(text)
          );

        return isHeading ? (
          <h2
            key={index}
            className="text-2xl font-semibold mt-10 mb-4 text-gray-900"
          >
            {cleanText}
          </h2>
        ) : (
          <p
            key={index}
            className="text-base md:text-lg leading-8 text-gray-700 mb-6 whitespace-pre-line"
          >
            {cleanText}
          </p>
        );
      })}
  </article>

</div>


          {/* LIKES, COMMENTS AND PRIVATE FEEDBACK */}
          <section className="mt-10 space-y-8">
            {/* LIKE */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleLike}
                disabled={!isAuthenticated || authLoading}
                className={`rounded-lg px-5 py-3 font-semibold transition ${
                  liked
                    ? "bg-sky-600 text-white hover:bg-sky-700"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                } disabled:cursor-not-allowed disabled:opacity-60`}
              >
                {liked ? "♥ Liked" : "♡ Like"}
              </button>
              <span className="text-gray-600">
                {likesCount} {likesCount === 1 ? "Like" : "Likes"}
              </span>
              {!isAuthenticated && !authLoading && (
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="text-sm text-sky-600 underline"
                >
                  Login to like
                </button>
              )}
            </div>

            {/* COMMENTS */}
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-2xl font-bold">Comments ({comments.length})</h2>

              {isAuthenticated ? (
                <form onSubmit={handleAddComment} className="mb-7">
                  <textarea
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                    maxLength={1000}
                    rows={3}
                    placeholder="Share your thoughts about this blog..."
                    className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  <div className="mt-3 flex justify-end">
                    <button
                      type="submit"
                      disabled={commentLoading || !commentText.trim()}
                      className="rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
                    >
                      {commentLoading ? "Posting..." : "Post Comment"}
                    </button>
                  </div>
                </form>
              ) : (
                <p className="mb-6 text-gray-600">
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="font-semibold text-sky-600 underline"
                  >
                    Login
                  </button>{" "}
                  to write a comment.
                </p>
              )}

              {comments.length > 0 ? (
                <div className="space-y-5">
                  {comments.map((comment) => {
                    const isOwner =
                      profile &&
                      (String(comment.user) === String(profile._id) ||
                        String(comment.user?._id) === String(profile._id));
                    const canDelete = isAuthenticated && (isOwner || profile?.role === "admin");

                    return (
                      <article key={comment._id} className="border-b pb-4 last:border-b-0">
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            {comment.userPhoto ? (
                              <img
                                src={comment.userPhoto}
                                alt={comment.userName || "User"}
                                className="h-9 w-9 rounded-full object-cover"
                              />
                            ) : (
                              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-700">
                                {(comment.userName || "U").charAt(0).toUpperCase()}
                              </div>
                            )}
                            <div>
                              <p className="font-semibold text-gray-800">{comment.userName || "User"}</p>
                              <p className="text-xs text-gray-500">
                                {comment.createdAt ? new Date(comment.createdAt).toLocaleString() : ""}
                              </p>
                            </div>
                          </div>
                          {canDelete && (
                            <button
                              type="button"
                              onClick={() => handleDeleteComment(comment._id)}
                              className="shrink-0 text-sm font-medium text-red-600 hover:text-red-700"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                        <p className="whitespace-pre-wrap break-words text-gray-700">{comment.content}</p>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-500">No comments yet. Be the first to comment!</p>
              )}
            </div>

            {/* PRIVATE FEEDBACK */}
            <div className="rounded-xl border bg-slate-50 p-6">
              <h2 className="text-xl font-bold">Private Feedback</h2>
              <p className="mt-2 text-sm text-gray-600">
                Share feedback with the BlogSphere team. Your feedback will not appear in public comments.
              </p>
              {isAuthenticated ? (
                <form onSubmit={handleFeedback} className="mt-4">
                  <textarea
                    value={feedback}
                    onChange={(event) => setFeedback(event.target.value)}
                    maxLength={2000}
                    rows={4}
                    placeholder="Write your private feedback..."
                    className="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-sky-300"
                  />
                  <div className="mt-3 flex justify-end">
                    <button
                      type="submit"
                      disabled={feedbackLoading || !feedback.trim()}
                      className="rounded-lg bg-slate-800 px-5 py-2.5 font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
                    >
                      {feedbackLoading ? "Submitting..." : "Submit Feedback"}
                    </button>
                  </div>
                </form>
              ) : (
                <p className="mt-4 text-gray-600">
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="font-semibold text-sky-600 underline"
                  >
                    Login
                  </button>{" "}
                  to submit private feedback.
                </p>
              )}
            </div>
          </section>

             
{/* AI SUMMARIZER */}
<section className="mt-14 mb-10 border-y border-[#dedbd4] py-8">

  <div className="max-w-3xl">
    <p className="text-xs uppercase tracking-widest font-semibold text-amber-800 mb-3">
      Reading Assistant
    </p>

    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
      Article Summary
    </h2>

    <p className="text-gray-600 mt-3 mb-6 leading-7">
      Short on time? Get the key ideas from this article with the help of AI.
    </p>

    <button
      onClick={handleSummarize}
      disabled={loading}
      className="border border-gray-800 bg-gray-900 text-white px-6 py-3 text-sm hover:bg-gray-700 transition-colors disabled:opacity-50"
    >
      {loading ? "Preparing summary..." : "Generate Summary"}
    </button>

    {summary && (
      <div className="mt-8 border-l-2 border-amber-800 pl-5 py-2">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Key Takeaways
        </h3>

       <div className="text-gray-700 leading-8 space-y-4">
  {summary
    .replace(/\*\*/g, "")
    .split(/\n+/)
    .filter((line) => line.trim())
    .map((line, index) => (
      <p key={index}>
        {line.trim()}
      </p>
    ))}
</div>
      </div>
    )}
  </div>
</section>

       
{/* ASK AI ASSISTANT */}
<section className="mt-14 mb-12 border-y border-[#dedbd4] py-8">

  <div className="mb-7">
    <p className="text-xs uppercase tracking-widest font-semibold text-amber-800 mb-3">
      Interactive Reading
    </p>

    <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
      Ask BlogSphere AI
    </h2>

    <p className="text-gray-600 mt-3 leading-7">
      Have a question about this article? Get a little more clarity with AI.
    </p>
  </div>

  {/* Suggested Questions */}
  <div className="mb-7">
    <p className="text-sm font-semibold text-gray-800 mb-3">
      Some questions to get started
    </p>

    <div className="flex flex-wrap gap-3">
      {suggestions.map((item) => (
        <button
          key={item}
          onClick={() => handleAskAI(item)}
          disabled={chatLoading}
          className="text-sm border border-[#dedbd4] px-4 py-2 text-gray-700 hover:border-[#9b603c] hover:text-[#9b603c] transition-colors disabled:opacity-50"
        >
          {item}
        </button>
      ))}
    </div>
  </div>

  {/* Chat Messages */}
  {chat.length > 0 && (
    <div className="space-y-5 mb-7 max-h-[450px] overflow-y-auto">
      {chat.map((message, index) => (
        <div
          key={index}
          className={`flex ${
            message.role === "user"
              ? "justify-end"
              : "justify-start"
          }`}
        >
          <div
            className={`max-w-[85%] px-5 py-4 ${
              message.role === "user"
                ? "bg-[#292722] text-white"
                : "bg-[#f1eee8] text-gray-800"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wide mb-2 opacity-70">
              {message.role === "user" ? "You" : "BlogSphere AI"}
            </p>

            <p className="whitespace-pre-wrap leading-7 text-sm md:text-base">
              {message.text}
            </p>
          </div>
        </div>
      ))}

      {chatLoading && (
        <p className="text-sm text-gray-500">
          BlogSphere AI is thinking...
        </p>
      )}
    </div>
  )}

  {/* Question Input */}
  <form
    onSubmit={(event) => {
      event.preventDefault();
      handleAskAI();
    }}
    className="flex flex-col sm:flex-row gap-3"
  >
    <input
      type="text"
      value={question}
      onChange={(event) => setQuestion(event.target.value)}
      placeholder="Ask anything about this article..."
      maxLength={500}
      className="flex-1 min-w-0 border border-[#dedbd4] bg-transparent px-4 py-3 outline-none focus:border-[#9b603c]"
    />

    <button
      type="submit"
      disabled={chatLoading || !question.trim()}
      className="bg-[#292722] text-white px-7 py-3 text-sm hover:bg-[#45413a] transition-colors disabled:opacity-50"
    >
      {chatLoading ? "Thinking..." : "Ask AI"}
    </button>
  </form>

</section>


{/* YOU MAY ALSO LIKE */}
<section className="mt-16 mb-12 border-t border-[#dedbd4] pt-10">

  <div className="mb-8">
    <p className="text-xs uppercase tracking-widest font-semibold text-amber-800">
      Discover More
    </p>

    <h2 className="text-3xl font-semibold text-gray-900 mt-3">
      You May Also Like
    </h2>

    <p className="text-gray-600 mt-2">
      More stories worth your time.
    </p>
  </div>

  {recommendationLoading ? (
    <p className="text-gray-500 py-6">
      Finding related articles...
    </p>
  ) : recommendations.length > 0 ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">

      {recommendations.map((blog) => (
        <article
          key={blog._id}
          role="button"
          tabIndex={0}
          onClick={() => navigate(`/blog/${blog._id}`)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              navigate(`/blog/${blog._id}`);
            }
          }}
          className="group cursor-pointer"
        >
          <div className="overflow-hidden mb-4">
            <img
              src={blog.blogImage?.url || "/imgPL.webp"}
              alt={blog.title}
              loading="lazy"
              className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>

          <p className="text-xs uppercase tracking-wider font-semibold text-amber-800 mb-2">
            {blog.category}
          </p>

          <h3 className="text-xl font-semibold leading-snug text-gray-900 mb-3 group-hover:text-amber-800 transition-colors">
            {blog.title}
          </h3>

          <p className="text-sm text-gray-600 leading-6 line-clamp-3">
            {blog.about?.replace(/[#*]/g, "")}
          </p>

          <p className="text-sm font-semibold text-gray-900 mt-4">
            Read article →
          </p>
        </article>
      ))}

    </div>
  ) : (
    <p className="text-gray-500 border-t border-[#dedbd4] py-6">
      No related articles available right now.
    </p>
   )}

</section>

</section>

      )}
    </main>
  );
}

export default Detail;
