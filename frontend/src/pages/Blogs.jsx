
import React, { useMemo, useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";

function Blogs() {
  const { blogs } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = useMemo(() => {
  const mainCategories = [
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
  ];

  const existingCategories = (blogs || [])
    .map((blog) => blog.category)
    .filter(Boolean);

  return [
    "All",
    ...new Set([...mainCategories, ...existingCategories]),
  ];
}, [blogs]);


  const filteredBlogs = useMemo(() => {
    return (blogs || []).filter((blog) => {
      const query = search.toLowerCase().trim();

      const matchesSearch =
        !query ||
        blog.title?.toLowerCase().includes(query) ||
        blog.category?.toLowerCase().includes(query) ||
        blog.adminName?.toLowerCase().includes(query) ||
        blog.about?.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All" ||
        blog.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [blogs, search, selectedCategory]);

  return (
    <main className="blogs-page">
      <div className="editorial-container">

        <section className="blogs-heading">
          <p className="eyebrow">THE BLOGSPHERE COLLECTION</p>
          <h1>Explore our <span>stories.</span></h1>
          <p>
            Discover fresh perspectives, thoughtful ideas and stories
            covering the subjects that matter.
          </p>
        </section>

        {/* Search and filters */}
        <section className="blogs-toolbar">
          <div className="blogs-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search articles, topics or authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                ×
              </button>
            )}
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "category-filter active"
                    : "category-filter"
                }
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Results */}
        <div className="blogs-results-heading">
          <h2>{selectedCategory === "All" ? "All Articles" : selectedCategory}</h2>
          <span>{filteredBlogs.length} ARTICLES</span>
        </div>

        {filteredBlogs.length > 0 ? (
          <div className="blogs-grid">
            {filteredBlogs.map((blog) => (
              <Link
                to={`/blog/${blog._id || blog.id}`}
                key={blog._id || blog.id}
                className="blog-card group"
              >
                <div className="blog-card-image">
                  <img
                    src={blog.blogImage?.url}
                    alt={blog.title}
                    loading="lazy"
                  />
                  <span className="blog-card-category">
                    {blog.category || "Article"}
                  </span>
                </div>

                <div className="blog-card-content">
                  <p className="blog-card-author">
                    BY {blog.adminName || "EDITORIAL TEAM"}
                  </p>

                  <h3>{blog.title}</h3>

                  <p className="blog-card-description">
                    {blog.about
                      ? `${blog.about.slice(0, 115)}${blog.about.length > 115 ? "..." : ""}`
                      : "Discover this story on CilliBlog."}
                  </p>

                  <span className="blog-read-link">
                    Read article <span>↗</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="blogs-empty">
            <h3>No stories found.</h3>
            <p>Try another keyword or choose a different category.</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default Blogs;
