
import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { BsYoutube } from "react-icons/bs";

const Footer = () => {
  const links = [
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
    { name: "Daily Brief", path: "/daily-brief" },
    { name: "Creators", path: "/creators" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="mt-16 bg-[#e9e1d5] text-[#25221e] dark:bg-[#201d1a] dark:text-[#f5f1e8] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-8">

        {/* Editorial message */}
        <div className="mb-14">
          <p className="text-xs tracking-[0.3em] font-semibold uppercase text-[#8b5738] dark:text-[#c18a65] mb-6">
            BlogSphere — An Open Journal
          </p>

          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight">
            Every story leaves a mark.
            <br />
            <span className="italic text-[#9b603c] dark:text-[#c18a65]">
              What's yours?
            </span>
          </h2>

          <p className="mt-6 text-sm md:text-base text-[#62584e] dark:text-[#b9afa5] max-w-xl leading-7">
            A space for stories, ideas and perspectives that matter.
            Read something inspiring, or share a story of your own.
          </p>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-3 mt-7 border-b border-[#8b5738] dark:border-[#c18a65] pb-2 text-sm font-semibold tracking-wide hover:gap-5 transition-all"
          >
            EXPLORE STORIES <span>↗</span>
          </Link>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-[#c9bdae] dark:border-[#49413a] pt-7 flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="text-xl font-bold tracking-tight">
            Blog<span className="text-[#9b603c] dark:text-[#c18a65]">Sphere.</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-xs font-medium text-[#62584e] dark:text-[#b9afa5] hover:text-[#9b603c] dark:hover:text-[#d6a47f] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a href="https://github.com/alok8171/BlogSphere" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub className="text-xl hover:text-[#9b603c] dark:hover:text-[#c18a65] transition-colors" />
            </a>
            <a href="#" aria-label="YouTube">
              <BsYoutube className="text-xl hover:text-[#9b603c] dark:hover:text-[#c18a65] transition-colors" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <FaLinkedin className="text-xl hover:text-[#9b603c] dark:hover:text-[#c18a65] transition-colors" />
            </a>
          </div>
        </div>

        <div className="mt-7 text-center md:text-left text-xs text-[#82786d] dark:text-[#91877d]">
          © 2026 BlogSphere. All rights reserved. Made for curious minds.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
