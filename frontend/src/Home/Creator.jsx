import { API_URL } from "../config";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Creator() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdmins = async () => {
      try {
        const { data } = await axios.get(
          `${API_URL}/api/users/admins`,
          { withCredentials: true }
        );

        setAdmins(Array.isArray(data.admins) ? data.admins : []);
      } catch (error) {
        console.error("Creator fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, []);

  const getInitials = (name = "") =>
    name.trim().split(/\s+/).slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("");

  return (
    <section className="creator-section">
      <div className="editorial-container">
        <div className="creator-heading">
          <div>
            <p className="eyebrow">THE VOICES BEHIND BLOGSPHERE</p>
            <h2>Meet our <span>creators.</span></h2>
            <p className="creator-description">
              Every story begins with a perspective.
              Meet the people sharing theirs with our community.
            </p>
          </div>

          <Link to="/creators" className="creator-view-all">
            Meet all creators ↗
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-500 py-10">Loading creators...</p>
        ) : admins.length > 0 ? (
          <div className="creator-grid">
            {admins.slice(0, 4).map((creator, index) => (
              <article className="creator-card" key={creator._id}>
                <div className="creator-number">
                  CONTRIBUTOR · 0{index + 1}
                </div>

                <div className="creator-avatar">
                  {creator.photo?.url ? (
                    <img
                      src={creator.photo.url}
                      alt={creator.name || "Creator"}
                      loading="lazy"
                    />
                  ) : (
                    <span>{getInitials(creator.name)}</span>
                  )}
                </div>

                <h3>{creator.name || "BlogSphere Creator"}</h3>

                <p className="creator-role">
                  {creator.role || "Community Creator"}
                </p>

                <div className="creator-card-bottom">
                  <span>Sharing perspectives</span>
                  <span>↗</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 py-10">
            No creators available at the moment.
          </p>
        )}
      </div>
    </section>
  );
}

export default Creator;
