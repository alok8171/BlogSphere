
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";

function Hero() {
  const { blogs } = useAuth();
  const phrases = [
  "your time.",
  "your curiosity.",
  "your perspective.",
  "your next idea.",
];

const [phraseIndex, setPhraseIndex] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setPhraseIndex((prev) => (prev + 1) % phrases.length);
  }, 2800);

  return () => clearInterval(interval);
}, []);

  if (!blogs || blogs.length === 0) {
    return (
      <section className="cb-hero">
        <div className="cb-container cb-hero-loading">
          Loading stories...
        </div>
      </section>
    );
  }

  const featured = blogs[0];
  const latest = blogs.slice(1, 4);

  return (
    <section className="cb-hero">
      <div className="cb-container">
        <div className="cb-hero-intro">
          <div>
            <p className="cb-eyebrow">THE BLOGSPHERE JOURNAL</p>
            <h1>
  Stories worth
  <br />
  <span key={phraseIndex} className="cb-animated-word">
    {phrases[phraseIndex]}
  </span>
</h1>
          </div>

          <p className="cb-hero-description">
            Thoughtful ideas, fresh perspectives and stories from
            technology, culture, business and everyday life.
          </p>
        </div>

        <div className="cb-hero-grid">
          <Link
            to={`/blog/${featured._id}`}
            className="cb-featured-story"
          >
            <img
              src={featured.blogImage?.url}
              alt={featured.title}
            />

            <div className="cb-featured-shade" />

            <div className="cb-featured-content">
              <span className="cb-category">
                {featured.category || "Featured"}
              </span>

              <h2>{featured.title}</h2>

              <p>
                By {featured.adminName || "CilliBlog Editorial Team"}
              </p>

              <span className="cb-read-link">Read story ↗</span>
            </div>
          </Link>

          <div className="cb-editors-picks">
            <div className="cb-picks-heading">
              <h2>Editor's Picks</h2>
              <span>SELECTED STORIES</span>
            </div>

            {latest.map((blog, index) => (
              <Link
                to={`/blog/${blog._id}`}
                key={blog._id}
                className="cb-pick-item"
              >
                <img
                  src={blog.blogImage?.url}
                  alt={blog.title}
                />

                <div className="cb-pick-info">
                  <span>{blog.category || "Article"}</span>
                  <h3>{blog.title}</h3>
                  <p>{blog.adminName || "Editorial Team"}</p>
                </div>

                <span className="cb-pick-number">
                  0{index + 1}
                </span>
              </Link>
            ))}

            <Link to="/blogs" className="cb-explore-link">
              Explore all stories <span>↗</span>
            </Link>
          </div>
        </div>

        <div className="cb-hero-footer">
          <span>INDEPENDENT IDEAS. DIFFERENT PERSPECTIVES.</span>
          <span>READ · EXPLORE · DISCOVER</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
