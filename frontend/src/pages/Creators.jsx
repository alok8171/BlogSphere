import { API_URL } from "../config";

import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";

function Creators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCreators = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await axios.get(
        `${API_URL}/api/users/admins`,
        { withCredentials: true }
      );

      setCreators(Array.isArray(data.admins) ? data.admins : []);
    } catch (err) {
      console.error("Creators fetch error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load creators. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCreators();
  }, [fetchCreators]);

  const getInitials = (name = "") =>
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "C";

  return (
    <main className="min-h-screen bg-[#faf9f6] dark:bg-[#171717] text-[#25231f] dark:text-[#f5f1e8] transition-colors duration-300">

      {/* Page Heading */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-8 sm:pb-10">
        <p className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#a47758] mb-3 sm:mb-4">
          The people behind the stories
        </p>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#25231f] dark:text-[#f5f1e8] leading-tight">
              Meet our{" "}
              <span className="italic text-[#a47758]">creators.</span>
            </h1>

            <p className="text-gray-600 dark:text-[#aaa39a] mt-3 sm:mt-4 max-w-xl text-sm sm:text-lg leading-relaxed">
              Discover the people who contribute ideas, perspectives
              and stories to the BlogSphere community.
            </p>
          </div>

          <div className="border border-[#e7e2da] dark:border-[#3b3b3b] bg-white dark:bg-[#242424] px-5 sm:px-6 py-3 sm:py-4 rounded-sm w-fit min-w-36">
            <p className="text-3xl font-serif text-[#25231f] dark:text-[#f5f1e8]">
              {loading ? "—" : creators.length}
            </p>
            <p className="text-xs tracking-widest uppercase text-gray-500 dark:text-[#aaa39a] mt-1">
              Total creators
            </p>
          </div>
        </div>

        <div className="border-t border-[#e5e0d8] dark:border-[#383838] mt-8 sm:mt-10" />
      </section>

      {/* Creators Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-12 sm:pb-20">

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="bg-white dark:bg-[#242424] border border-[#eeeae3] dark:border-[#3b3b3b] animate-pulse"
              >
                <div className="h-32 sm:h-36 bg-gray-200 dark:bg-[#353535]" />
                <div className="p-5 sm:p-6">
                  <div className="h-5 bg-gray-200 dark:bg-[#353535] w-1/2 mb-4" />
                  <div className="h-3 bg-gray-200 dark:bg-[#353535] w-3/4 mb-3" />
                  <div className="h-3 bg-gray-200 dark:bg-[#353535] w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16 sm:py-20">
            <p className="text-red-600 dark:text-red-400 text-base sm:text-lg">
              {error}
            </p>
            <button
              onClick={fetchCreators}
              className="mt-5 px-6 py-2 bg-[#25231f] dark:bg-[#c18a65] text-white dark:text-[#171717] hover:bg-[#a47758] transition"
            >
              Try Again
            </button>
          </div>
        ) : creators.length === 0 ? (
          <div className="text-center py-16 sm:py-24">
            <h2 className="text-2xl font-serif text-gray-800 dark:text-[#f5f1e8]">
              No creators yet
            </h2>
            <p className="text-gray-500 dark:text-[#aaa39a] mt-2">
              Registered creators will appear here.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-5 sm:mb-7">
              <h2 className="text-xl font-serif text-[#25231f] dark:text-[#f5f1e8]">
                Our community
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-[#aaa39a]">
                {creators.length}{" "}
                {creators.length === 1 ? "creator" : "creators"}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
              {creators.map((creator) => (
                <CreatorCard
                  key={creator._id}
                  creator={creator}
                  getInitials={getInitials}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

function CreatorCard({ creator, getInitials }) {
  const [imageError, setImageError] = useState(false);
  const photoUrl = creator.photo?.url;

  return (
    <article className="group bg-white dark:bg-[#242424] border border-[#eae6df] dark:border-[#3b3b3b] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-black/30">

      {/* Cover */}
      <div className="h-32 sm:h-36 bg-[#e9e3d9] dark:bg-[#39312b] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#d9c9b8] via-[#b99c82] to-[#786756] dark:from-[#554438] dark:via-[#49382e] dark:to-[#29221e]" />

        <div className="absolute top-5 left-5 sm:left-6 text-white/80 text-[10px] sm:text-xs tracking-[0.2em] uppercase">
          BlogSphere Community
        </div>

        <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-black/15 to-transparent" />
      </div>

      {/* Creator Details */}
      <div className="px-5 sm:px-6 pb-6 sm:pb-7">
        <div className="flex items-end justify-between -mt-11 sm:-mt-12 relative">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white dark:border-[#242424] bg-[#eee8df] dark:bg-[#39312b] overflow-hidden flex items-center justify-center shadow-sm">
            {photoUrl && !imageError ? (
              <img
                src={photoUrl}
                alt={creator.name || "Creator"}
                className="w-full h-full object-cover"
                loading="lazy"
                onError={() => setImageError(true)}
              />
            ) : (
              <span className="text-2xl font-serif text-[#8c6d53] dark:text-[#d6a47f]">
                {getInitials(creator.name)}
              </span>
            )}
          </div>

          <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-[#9a7659] dark:text-[#d6a47f] bg-[#f5f0e9] dark:bg-[#39312b] px-3 py-1.5">
            {creator.role || "Creator"}
          </span>
        </div>

        <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-serif text-[#25231f] dark:text-[#f5f1e8] group-hover:text-[#a47758] dark:group-hover:text-[#d6a47f] transition-colors break-words">
          {creator.name || "Unnamed Creator"}
        </h3>

        <div className="border-t border-[#eeeae3] dark:border-[#3b3b3b] mt-5 pt-5 space-y-4">

          <div className="flex items-start gap-3">
            <span className="text-[#a47758] dark:text-[#d6a47f] mt-0.5">✉</span>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-[#888078]">
                Email address
              </p>
              <p className="text-sm text-gray-700 dark:text-[#d6d0c8] mt-1 break-all">
                {creator.email || "Not available"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-[#a47758] dark:text-[#d6a47f] mt-0.5">☎</span>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-widest text-gray-400 dark:text-[#888078]">
                Phone number
              </p>
              <p className="text-sm text-gray-700 dark:text-[#d6d0c8] mt-1 break-words">
                {creator.phone || "Not available"}
              </p>
            </div>
          </div>

        </div>

        <div className="mt-5 sm:mt-6 pt-4 border-t border-[#eeeae3] dark:border-[#3b3b3b] flex items-center justify-between">
          <span className="text-[11px] sm:text-xs text-gray-400 dark:text-[#888078] tracking-wide">
            BlogSphere Contributor
          </span>
          <span className="text-[#a47758] dark:text-[#d6a47f] text-lg group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
      </div>
    </article>
  );
}

export default Creators;
