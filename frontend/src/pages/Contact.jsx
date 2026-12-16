
import React from "react";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      access_key: "c660c9ce-c6f9-41f7-aa0f-8a24ea887b94",
      name: data.username,
      email: data.email,
      message: data.message,
    };

    try {
      const response = await axios.post(
        "https://api.web3forms.com/submit",
        userInfo
      );

      if (response.data.success) {
        toast.success("Message sent successfully");
        reset();
      } else {
        toast.error(response.data.message || "Unable to send message");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error("An error occurred. Please try again.");
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-md border border-[#e4dfd7] dark:border-[#45403a] bg-white dark:bg-[#202020] text-[#292722] dark:text-[#f5f1e8] placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:border-[#a47758] dark:focus:border-[#c18a65] transition-colors";

  return (
    <main className="min-h-screen bg-[#faf9f6] dark:bg-[#171717] text-[#25231f] dark:text-[#f5f1e8] transition-colors duration-300">

      {/* Page Heading */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-8">
        <p className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#a47758] mb-3">
          Get in touch
        </p>

        <h1 className="text-4xl sm:text-5xl font-serif leading-tight">
          Let's start a{" "}
          <span className="italic text-[#a47758]">conversation.</span>
        </h1>

        <p className="text-sm sm:text-base text-gray-600 dark:text-[#aaa39a] mt-4 max-w-xl leading-relaxed">
          Have a question, suggestion or feedback? We'd love to
          hear from you. Send us a message and we'll get back to you.
        </p>

        <div className="border-t border-[#e5e0d8] dark:border-[#383838] mt-8" />
      </section>

      {/* Contact Content */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-7 lg:gap-12">

          {/* Contact Form */}
          <div className="md:col-span-3 bg-white dark:bg-[#242424] border border-[#eae6df] dark:border-[#3b3b3b] p-5 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-serif text-[#25231f] dark:text-[#f5f1e8]">
              Send us a message
            </h2>

            <p className="text-sm text-gray-500 dark:text-[#aaa39a] mt-2 mb-7">
              Fill in the details below to reach our team.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-2 text-[#49443d] dark:text-[#d6d0c8]">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className={inputClass}
                  {...register("username", {
                    required: "Please enter your name",
                  })}
                />

                {errors.username && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2 text-[#49443d] dark:text-[#d6d0c8]">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className={inputClass}
                  {...register("email", {
                    required: "Please enter your email",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Please enter a valid email address",
                    },
                  })}
                />

                {errors.email && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium mb-2 text-[#49443d] dark:text-[#d6d0c8]">
                  Your Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message here..."
                  className={`${inputClass} resize-y`}
                  {...register("message", {
                    required: "Please enter your message",
                    minLength: {
                      value: 10,
                      message: "Message must contain at least 10 characters",
                    },
                  })}
                />

                {errors.message && (
                  <p className="text-sm text-red-500 mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3 bg-[#292722] dark:bg-[#c18a65] text-white dark:text-[#171717] font-medium rounded-md hover:bg-[#a47758] dark:hover:bg-[#d5a17c] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-2">
            <div className="mb-6">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#a47758] mb-3">
                Contact details
              </p>

              <h2 className="text-2xl font-serif text-[#25231f] dark:text-[#f5f1e8]">
                Contact Information
              </h2>

              <p className="text-sm text-gray-500 dark:text-[#aaa39a] mt-2 leading-relaxed">
                You can also reach us directly through the
                following contact details.
              </p>
            </div>

            <div className="space-y-4">

              {/* Phone */}
              <div className="flex items-start gap-4 p-5 bg-white dark:bg-[#242424] border border-[#eae6df] dark:border-[#3b3b3b]">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-[#f5eee7] dark:bg-[#39312b] text-[#a47758] dark:text-[#d6a47f] rounded-full">
                  <FaPhone />
                </div>

                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-gray-400 dark:text-[#888078]">
                    Phone Number
                  </p>
                  <p className="text-sm sm:text-base font-medium mt-2 text-[#292722] dark:text-[#f5f1e8]">
                    +91 9005598171
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 p-5 bg-white dark:bg-[#242424] border border-[#eae6df] dark:border-[#3b3b3b]">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-[#f5eee7] dark:bg-[#39312b] text-[#a47758] dark:text-[#d6a47f] rounded-full">
                  <FaEnvelope />
                </div>

                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-gray-400 dark:text-[#888078]">
                    Email Address
                  </p>
                  <p className="text-sm sm:text-base font-medium mt-2 break-all text-[#292722] dark:text-[#f5f1e8]">
                    heyalok2003@gmail.com
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4 p-5 bg-white dark:bg-[#242424] border border-[#eae6df] dark:border-[#3b3b3b]">
                <div className="w-10 h-10 shrink-0 flex items-center justify-center bg-[#f5eee7] dark:bg-[#39312b] text-[#a47758] dark:text-[#d6a47f] rounded-full">
                  <FaMapMarkerAlt />
                </div>

                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-gray-400 dark:text-[#888078]">
                    Location
                  </p>
                  <p className="text-sm sm:text-base font-medium mt-2 text-[#292722] dark:text-[#f5f1e8]">
                    Delhi, NCR, India
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-6 p-5 border-l-2 border-[#a47758] bg-[#f1ece5] dark:bg-[#29231f]">
              <p className="font-serif italic text-lg text-[#49443d] dark:text-[#d6d0c8]">
                "Every great conversation begins with a simple hello."
              </p>
              <p className="text-[10px] uppercase tracking-widest text-[#a47758] mt-3">
                The BlogSphere Team
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
