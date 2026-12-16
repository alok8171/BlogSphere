
import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

const API = "http://localhost:4001/api";

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blogs, setblogs] = useState({});
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);

  const [recommendations, setRecommendations] = useState([]);
  const [recommendationLoading, setRecommendationLoading] = useState(false);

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
