
import React from "react";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";

function Devotional() {
  const { blogs } = useAuth();

  const devotionalBlogs =
    blogs?.filter(
      (blog) => blog.category?.toLowerCase() === "devotion"
    ) || [];

  return (
    <section className="devotional-section">
      <div className="editorial-container">
        <div className="devotional-heading">
          <div>
            <p className="eyebrow">FAITH · CULTURE · WISDOM</p>
            <h2>Stories of <span>faith.</span></h2>
            <p className="devotional-description">
              Explore timeless teachings, spiritual perspectives
              and stories that inspire a meaningful life.
            </p>
          </div>

          <Link to="/blogs" className="devotional-view-all">
            Explore all stories ↗
          </Link>
        </div>

        {devotionalBlogs.length > 0 ? (
          <div className="devotional-grid">
            {devotionalBlogs.slice(0, 4).map((blog) => (
              <Link
                to={`/blog/${blog._id}`}
                key={blog._id}
                className="devotional-card group"
              >
                <div className="devotional-image">
                  <img
                    src={blog.blogImage?.url}
                    alt={blog.title}
                    loading="lazy"
                  />
                  <span>DEVOTION</span>
                </div>

                <div className="devotional-card-content">
                  <p>SPIRITUALITY & CULTURE</p>
                  <h3>{blog.title}</h3>
                  <span>Read the story ↗</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 py-8">
            No devotional stories available yet.
          </p>
        )}
      </div>
    </section>
  );
}

export default Devotional;
