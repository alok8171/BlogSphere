
import React from "react";
import { Link } from "react-router-dom";

function About() {
  const topics = [
    {
      number: "01",
      title: "Technology & AI",
      description: "Ideas, innovation and the future of the digital world.",
    },
    {
      number: "02",
      title: "Business & Finance",
      description: "Startups, financial awareness and business insights.",
    },
    {
      number: "03",
      title: "Science & Education",
      description: "Discoveries, knowledge and practical learning.",
    },
    {
      number: "04",
      title: "Culture & Lifestyle",
      description: "Entertainment, travel, sports and everyday stories.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#24231f] dark:bg-[#171717] dark:text-[#f5f1e8] transition-colors duration-300">

      {/* Page Introduction */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-16">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#9a6949] dark:text-[#c18a65] mb-6">
          About BlogSphere
        </p>

        <div className="grid md:grid-cols-2 gap-10 items-end">
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.08]">
            A space for
            <br />
            <span className="text-[#a16d4d] dark:text-[#c18a65] italic">
              ideas that matter.
            </span>
          </h1>

          <p className="text-gray-600 dark:text-[#b5ada2] text-base md:text-lg leading-8 max-w-xl">
            BlogSphere is a place to discover interesting ideas, explore
            different perspectives and share stories about technology,
            culture, business, entertainment and everyday life.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="border-t border-[#dedbd4] dark:border-[#393939]" />
      </div>

      {/* Our Story */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-12 gap-12">
        <div className="md:col-span-7">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9a6949] dark:text-[#c18a65] font-semibold mb-5">
            Our story
          </p>

          <h2 className="font-serif text-3xl md:text-4xl leading-snug mb-7">
            More than just a collection of articles.
          </h2>

          <p className="text-gray-600 dark:text-[#b5ada2] leading-8 mb-5">
            We believe good content should inform, inspire and make people
            curious. BlogSphere brings together articles across different
            subjects so readers can find something useful, interesting
            or simply worth their time.
          </p>

          <p className="text-gray-600 dark:text-[#b5ada2] leading-8">
            Whether you enjoy reading about programming, discovering new
            technology, following sports or exploring culture, our goal is
            to make every visit a meaningful reading experience.
          </p>
        </div>

        <div className="md:col-span-5 bg-[#f0ece5] dark:bg-[#242424] border border-transparent dark:border-[#393939] p-8 md:p-10 flex flex-col justify-center">
          <p className="font-serif text-3xl leading-snug">
            "Every story has a perspective. Every perspective has value."
          </p>

          <div className="w-12 h-[2px] bg-[#a16d4d] dark:bg-[#c18a65] mt-8 mb-4" />

          <p className="text-xs tracking-[0.18em] uppercase text-gray-500 dark:text-[#a69b8e]">
            The BlogSphere Journal
          </p>
        </div>
      </section>

      {/* What We Cover */}
      <section className="bg-[#f0ede7] dark:bg-[#202020] py-16 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <p className="text-xs tracking-[0.2em] uppercase text-[#9a6949] dark:text-[#c18a65] font-semibold mb-4">
            Explore our world
          </p>

          <h2 className="font-serif text-3xl md:text-4xl mb-10">
            Stories across interests.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {topics.map((item) => (
              <div
                key={item.number}
                className="bg-[#faf9f6] dark:bg-[#292929] p-7 border border-[#e2ded7] dark:border-[#3c3c3c] hover:border-[#a16d4d] dark:hover:border-[#a47758] transition-colors"
              >
                <span className="text-xs text-[#a16d4d] dark:text-[#c18a65] tracking-widest">
                  {item.number}
                </span>

                <h3 className="font-serif text-2xl mt-7 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 dark:text-[#aaa198] leading-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 text-center">
        <p className="text-xs tracking-[0.2em] uppercase text-[#9a6949] dark:text-[#c18a65] font-semibold mb-5">
          Be part of the conversation
        </p>

        <h2 className="font-serif text-4xl md:text-5xl mb-6">
          Find your next good read.
        </h2>

        <p className="text-gray-500 dark:text-[#aaa198] max-w-xl mx-auto leading-7 mb-8">
          Explore articles, discover new topics and see the world through
          different perspectives.
        </p>

        <Link
          to="/blogs"
          className="inline-block bg-[#24231f] dark:bg-[#c18a65] text-white dark:text-[#171717] px-8 py-3 text-sm tracking-wide hover:bg-[#9a6949] dark:hover:bg-[#d09a75] transition-colors"
        >
          EXPLORE ARTICLES
        </Link>
      </section>

    </main>
  );
}

export default About;
