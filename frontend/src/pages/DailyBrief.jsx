import { API_URL } from "../config";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const API = `${API_URL}/api`;

function DailyBrief() {
  const [briefs, setBriefs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBriefs = async () => {
      try {
        const { data } = await axios.get(
          `${API}/ai/daily-brief`,
          { withCredentials: true }
        );

        setBriefs(data.briefs || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load Daily Brief"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBriefs();
  }, []);

  const categories = [
    "All",
    ...new Set(briefs.map((item) => item.category).filter(Boolean)),
  ];

  const filteredBriefs =
    selectedCategory === "All"
      ? briefs
      : briefs.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#f5f2ec] dark:bg-[#171717] text-[#292722] dark:text-[#f5f1e8]">
      <div className="max-w-6xl mx-auto px-5 py-14">

        <section className="mb-12">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-amber-800 dark:text-amber-500 mb-4">
            BLOGSPHERE · QUICK READ
          </p>

          <h1 className="text-4xl md:text-6xl font-serif font-semibold mb-5">
            Daily <span className="italic text-[#9b603c]">Brief.</span>
          </h1>

          <p className="max-w-2xl text-gray-600 dark:text-gray-400 leading-7">
            Stay informed with quick summaries of stories from
            across BlogSphere. Less time reading, more ideas to explore.
          </p>
        </section>

        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm border transition ${
                selectedCategory === category
                  ? "bg-[#292722] text-white dark:bg-[#e5d5c5] dark:text-black border-transparent"
                  : "border-[#d8d1c7] dark:border-[#49433d] hover:border-[#9b603c]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="py-16 text-center text-gray-500">
            Preparing your Daily Brief...
          </p>
        ) : filteredBriefs.length > 0 ? (
          <div className="space-y-8">
            {filteredBriefs.map((item, index) => (
              <article
                key={item._id}
                className="grid md:grid-cols-[260px_1fr] gap-6 border-b border-[#dedbd4] dark:border-[#403a34] pb-8"
              >
                <Link to={`/blog/${item._id}`}>
                  <img
                    src={item.image || "/imgPL.webp"}
                    alt={item.title}
                    className="w-full h-52 object-cover"
                  />
                </Link>

                <div className="flex flex-col justify-center">
                  <p className="text-xs uppercase tracking-widest text-amber-800 dark:text-amber-500 font-semibold mb-3">
                    {item.category} · BRIEF {String(index + 1).padStart(2, "0")}
                  </p>

                  <h2 className="text-2xl md:text-3xl font-serif font-semibold mb-3">
                    {(item.title || "").replace(/[.]+$/, "")}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-400 leading-7 mb-4">
                    {item.summary}
                  </p>

                  <p className="text-xs text-gray-500 mb-4">
                    BY {item.author}
                  </p>

                  <Link
                    to={`/blog/${item._id}`}
                    className="text-sm font-semibold text-[#9b603c] hover:underline"
                  >
                    Read Full Story →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-gray-500">
            No stories available in this category.
          </p>
        )}

      </div>
    </main>
  );
}

export default DailyBrief;
