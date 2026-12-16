
import axios from "axios";
import { useAuth } from "../context/AuthProvider";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const API = "http://localhost:4001/api";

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
          <p className="text-blue-600 uppercase text-xs font-bold mb-4">
            {blogs.category}
          </p>

          <h1 className="text-4xl font-bold mb-6">
            {blogs.title}
          </h1>

          <div className="flex items-center mb-6">
            {blogs.adminPhoto && (
              <img
                src={blogs.adminPhoto}
                alt="Author"
                className="w-12 h-12 rounded-full mr-4 object-cover"
              />
            )}

            <p className="text-lg font-semibold">
              {blogs.adminName}
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {blogs.blogImage?.url && (
              <img
                src={blogs.blogImage.url}
                alt={blogs.title}
                className="md:w-1/2 w-full h-[400px] object-cover rounded-lg shadow"
              />
            )}

            <div className="md:w-1/2 w-full">
              <p className="text-lg leading-8 whitespace-pre-wrap">
                {blogs.about}
              </p>
            </div>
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
          <section className="mt-10 border rounded-xl p-6 bg-gray-50">
            <h2 className="text-2xl font-bold">
              ✨ AI Blog Summarizer
            </h2>

            <p className="text-gray-600 mt-2 mb-5">
              Understand this article quickly with Gemini AI.
            </p>

            <button
              onClick={handleSummarize}
              disabled={loading}
              className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-700 disabled:opacity-50"
            >
              {loading ? "Generating..." : "Summarize with AI"}
            </button>

            {summary && (
              <div className="mt-6 bg-white border rounded-lg p-5">
                <h3 className="font-bold text-xl mb-3">
                  AI Generated Summary
                </h3>

                <p className="whitespace-pre-wrap leading-7 text-gray-700">
                  {summary}
                </p>
              </div>
            )}
          </section>

          {/* ASK AI ASSISTANT */}
          <section className="mt-8 border rounded-xl overflow-hidden bg-white shadow-sm">
            <div className="bg-gray-900 text-white p-5">
              <h2 className="text-2xl font-bold">
                🤖 Ask CilliBlog AI
              </h2>

              <p className="text-gray-300 text-sm mt-1">
                Have a question about this article? Ask Gemini AI.
              </p>
            </div>

            <div className="p-5">
              <p className="font-semibold text-gray-700 mb-3">
                Try asking:
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleAskAI(item)}
                    disabled={chatLoading}
                    className="text-sm border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-100 disabled:opacity-50"
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="space-y-4 mb-5 max-h-[450px] overflow-y-auto">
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
                      className={`max-w-[85%] rounded-xl p-4 ${
                        message.role === "user"
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <p className="text-xs font-bold mb-2 opacity-70">
                        {message.role === "user"
                          ? "YOU"
                          : "CILLIBLOG AI"}
                      </p>

                      <p className="whitespace-pre-wrap leading-7">
                        {message.text}
                      </p>
                    </div>
                  </div>
                ))}

                {chatLoading && (
                  <p className="text-sm text-gray-500 animate-pulse">
                    Gemini is thinking...
                  </p>
                )}
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  handleAskAI();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Ask anything about this blog..."
                  maxLength={500}
                  className="flex-1 min-w-0 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-gray-400"
                />

                <button
                  type="submit"
                  disabled={chatLoading || !question.trim()}
                  className="bg-gray-900 text-white px-5 py-3 rounded-lg disabled:opacity-50"
                >
                  Ask
                </button>
              </form>
            </div>
          </section>

          {/* YOU MAY ALSO LIKE */}
          <section className="mt-14 mb-10">
            <div className="mb-7">
              <p className="text-blue-600 uppercase text-xs font-bold tracking-wider">
                Discover More
              </p>

              <h2 className="text-3xl font-bold mt-2">
                You May Also Like
              </h2>

              <p className="text-gray-500 mt-2">
                Explore more blogs based on your current reading.
              </p>
            </div>

            {recommendationLoading ? (
              <p className="text-gray-500 animate-pulse">
                Finding related blogs...
              </p>
            ) : recommendations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                    className="cursor-pointer bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <img
                      src={blog.blogImage?.url || "/imgPL.webp"}
                      alt={blog.title}
                      className="w-full h-44 object-cover"
                    />

                    <div className="p-4">
                      <span className="text-xs font-bold uppercase text-blue-600">
                        {blog.category}
                      </span>

                      <h3 className="font-bold text-lg mt-2 mb-2 line-clamp-2">
                        {blog.title}
                      </h3>

                      <p className="text-sm text-gray-500 line-clamp-3">
                        {blog.about?.replace(/[#*]/g, "")}
                      </p>

                      <p className="text-blue-600 font-semibold text-sm mt-4">
                        Read More →
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 border rounded-lg p-5">
                No related blogs available right now.
              </p>
            )}
          </section>

        </section>
      )}
    </main>
  );
}

export default Detail;
