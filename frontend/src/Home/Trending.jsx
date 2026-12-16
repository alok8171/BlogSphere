
import React from "react";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

function Trending() {
  const { blogs } = useAuth();

  const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 600 }, items: 2 },
    mobile: { breakpoint: { max: 600, min: 0 }, items: 1 },
  };

  return (
    <section className="trending-section">
      <div className="editorial-container">
        <div className="trending-heading">
          <div>
            <p className="eyebrow">WHAT'S WORTH READING</p>
            <h2>Trending <span>stories.</span></h2>
          </div>
          <Link to="/blogs">View all articles ↗</Link>
        </div>

        {blogs?.length > 0 ? (
          <Carousel
            responsive={responsive}
            infinite={blogs.length > 3}
            arrows
            autoPlay={false}
            keyBoardControl
            containerClass="trending-carousel"
            itemClass="trending-carousel-item"
          >
            {blogs.slice(0, 8).map((blog, index) => (
              <Link
                to={`/blog/${blog._id || blog.id}`}
                key={blog._id || blog.id}
                className="trending-card"
              >
                <div className="trending-image">
                  <img
                    src={blog.blogImage?.url}
                    alt={blog.title}
                    loading="lazy"
                  />
                  <span>{blog.category || "Article"}</span>
                </div>

                <div className="trending-card-content">
                  <p>FEATURED STORY · 0{index + 1}</p>
                  <h3>{blog.title}</h3>
                  <span>
                    {blog.adminName || "CilliBlog Editorial Team"}
                  </span>
                </div>
              </Link>
            ))}
          </Carousel>
        ) : (
          <p className="text-gray-500 py-8">Loading stories...</p>
        )}
      </div>
    </section>
  );
}

export default Trending;
