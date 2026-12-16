import mongoose, { mongo } from "mongoose";
import { Blog } from "../models/blog.model.js";
import { v2 as cloudinary } from "cloudinary";
export const createBlog = async (req, res) => {
  try {
    if (!req.files || Object.keys(req.files).length === 0) {
      return res.status(400).json({ message: "Blog Image is required" });
    }
    const { blogImage } = req.files;
    const allowedFormats = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedFormats.includes(blogImage.mimetype)) {
      return res.status(400).json({
        message: "Invalid photo format. Only jpg and png are allowed",
      });
    }
    const { title, category, about } = req.body;
    if (!title || !category || !about) {
      return res
        .status(400)
        .json({ message: "title, category & about are required fields" });
    }
    const adminName = req?.user?.name;
    const adminPhoto = req?.user?.photo?.url;
    const createdBy = req?.user?._id;

    const cloudinaryResponse = await cloudinary.uploader.upload(
      blogImage.tempFilePath
    );
    if (!cloudinaryResponse || cloudinaryResponse.error) {
      console.log(cloudinaryResponse.error);
    }
    const blogData = {
      title,
      about,
      category,
      adminName,
      adminPhoto,
      createdBy,
      blogImage: {
        public_id: cloudinaryResponse.public_id,
        url: cloudinaryResponse.url,
      },
    };
    const blog = await Blog.create(blogData);

    res.status(201).json({
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal Server error" });
  }
};

export const deleteBlog = async (req, res) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);
  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }
  await blog.deleteOne();
  res.status(200).json({ message: "Blog deleted successfully" });
};

export const getAllBlogs = async (req, res) => {
  const allBlogs = await Blog.find();
  res.status(200).json(allBlogs);
};

export const getSingleBlogs = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid Blog id" });
  }
  const blog = await Blog.findById(id);
  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }
  res.status(200).json(blog);
};


export const getRelatedBlogs = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Blog id" });
    }

    const currentBlog = await Blog.findById(id);

    if (!currentBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const allBlogs = await Blog.find({
      _id: { $ne: currentBlog._id },
    });

    const stopWords = new Set([
      "the", "is", "a", "an", "and", "or", "of", "to",
      "in", "for", "on", "with", "this", "that", "are",
      "was", "be", "as", "by", "it", "from", "at", "how",
      "what", "why", "when", "can", "will", "you", "your",
    ]);

    const getKeywords = (text) =>
      new Set(
        text
          .toLowerCase()
          .replace(/[^a-z0-9\s]/g, " ")
          .split(/\s+/)
          .filter((word) => word.length > 2 && !stopWords.has(word))
      );

    const currentKeywords = getKeywords(
      `${currentBlog.title} ${currentBlog.about}`
    );

    const recommendations = allBlogs
      .map((blog) => {
        const blogKeywords = getKeywords(
          `${blog.title} ${blog.about}`
        );

        let score = 0;

        if (
          blog.category.toLowerCase() ===
          currentBlog.category.toLowerCase()
        ) {
          score += 5;
        }

        for (const keyword of currentKeywords) {
          if (blogKeywords.has(keyword)) {
            score += 1;
          }
        }

        return {
          blog,
          score,
        };
      })
      .filter((item) => item.score >= 3)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((item) => item.blog);

    return res.status(200).json({
      message: "Related blogs fetched successfully",
      recommendations,
    });
  } catch (error) {
    console.error("Related Blogs Error:", error);

    return res.status(500).json({
      message: "Unable to fetch related blogs",
    });
  }
};


export const getMyBlogs = async (req, res) => {
  const createdBy = req.user._id;
  const myBlogs = await Blog.find({ createdBy });
  res.status(200).json(myBlogs);
};

export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid Blog id" });
    }

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const { title, category, about } = req.body;

    if (title !== undefined) blog.title = title;
    if (category !== undefined) blog.category = category;
    if (about !== undefined) blog.about = about;

    // Upload image only when a new image is selected
    if (req.files?.blogImage) {
      const image = req.files.blogImage;
      const allowedFormats = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedFormats.includes(image.mimetype)) {
        return res.status(400).json({
          message: "Only JPG, PNG and WEBP images are allowed",
        });
      }

      const uploadedImage = await cloudinary.uploader.upload(
        image.tempFilePath
      );

      blog.blogImage = {
        public_id: uploadedImage.public_id,
        url: uploadedImage.secure_url,
      };
    }

    await blog.save();

    return res.status(200).json({
      message: "Blog updated successfully",
      blog,
    });
  } catch (error) {
    console.error("Update Blog Error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};