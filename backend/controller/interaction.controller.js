
import mongoose from "mongoose";
import { Blog } from "../models/blog.model.js";
import { Like } from "../models/like.model.js";
import { Comment } from "../models/comment.model.js";
import { Feedback } from "../models/feedback.model.js";

// LIKE / UNLIKE BLOG
export const toggleLike = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const existingLike = await Like.findOne({
      blog: id,
      user: req.user._id,
    });

    let liked;

    if (existingLike) {
      await existingLike.deleteOne();
      liked = false;
    } else {
      try {
        await Like.create({
          blog: id,
          user: req.user._id,
        });
        liked = true;
      } catch (error) {
        // Handles simultaneous duplicate like requests.
        if (error.code !== 11000) throw error;
        liked = true;
      }
    }

    const likesCount = await Like.countDocuments({ blog: id });

    return res.status(200).json({
      message: liked ? "Blog liked successfully" : "Blog unliked successfully",
      liked,
      likesCount,
    });
  } catch (error) {
    console.error("Toggle Like Error:", error);
    return res.status(500).json({ message: "Unable to update like" });
  }
};

// GET BLOG LIKE DETAILS
export const getLikeDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    const [likesCount, existingLike] = await Promise.all([
      Like.countDocuments({ blog: id }),
      Like.exists({ blog: id, user: req.user._id }),
    ]);

    return res.status(200).json({
      likesCount,
      liked: Boolean(existingLike),
    });
  } catch (error) {
    console.error("Get Like Details Error:", error);
    return res.status(500).json({ message: "Unable to fetch likes" });
  }
};

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    if (!content || !content.trim()) {
      return res.status(400).json({ message: "Comment cannot be empty" });
    }

    if (content.trim().length > 1000) {
      return res.status(400).json({
        message: "Comment cannot exceed 1000 characters",
      });
    }

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const comment = await Comment.create({
      blog: id,
      user: req.user._id,
      userName: req.user.name,
      userPhoto: req.user.photo?.url || "",
      content: content.trim(),
    });

    return res.status(201).json({
      message: "Comment added successfully",
      comment,
    });
  } catch (error) {
    console.error("Add Comment Error:", error);
    return res.status(500).json({ message: "Unable to add comment" });
  }
};

// GET BLOG COMMENTS
export const getComments = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const comments = await Comment.find({ blog: id })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      count: comments.length,
      comments,
    });
  } catch (error) {
    console.error("Get Comments Error:", error);
    return res.status(500).json({ message: "Unable to fetch comments" });
  }
};

// DELETE COMMENT
export const deleteComment = async (req, res) => {
  try {
    const { commentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({ message: "Invalid comment ID" });
    }

    const comment = await Comment.findById(commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const isOwner = comment.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        message: "You can only delete your own comments",
      });
    }

    await comment.deleteOne();

    return res.status(200).json({
      message: "Comment deleted successfully",
    });
  } catch (error) {
    console.error("Delete Comment Error:", error);
    return res.status(500).json({ message: "Unable to delete comment" });
  }
};

// SUBMIT PRIVATE FEEDBACK
export const submitFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { message } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Feedback cannot be empty" });
    }

    if (message.trim().length > 2000) {
      return res.status(400).json({
        message: "Feedback cannot exceed 2000 characters",
      });
    }

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    await Feedback.create({
      blog: id,
      user: req.user._id,
      userName: req.user.name,
      message: message.trim(),
    });

    return res.status(201).json({
      message: "Thank you! Your feedback has been submitted.",
    });
  } catch (error) {
    console.error("Submit Feedback Error:", error);
    return res.status(500).json({ message: "Unable to submit feedback" });
  }
};

// GET ALL PRIVATE FEEDBACK (ADMIN ONLY)
export const getAllFeedback = async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("blog", "title category")
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: feedbacks.length,
      feedbacks,
    });
  } catch (error) {
    console.error("Get All Feedback Error:", error);
    return res.status(500).json({
      message: "Unable to fetch feedback",
    });
  }
};

// DELETE FEEDBACK (ADMIN ONLY)
export const deleteFeedback = async (req, res) => {
  try {
    const { feedbackId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(feedbackId)) {
      return res.status(400).json({
        message: "Invalid feedback ID",
      });
    }

    const feedback = await Feedback.findById(feedbackId);

    if (!feedback) {
      return res.status(404).json({
        message: "Feedback not found",
      });
    }

    await feedback.deleteOne();

    return res.status(200).json({
      message: "Feedback deleted successfully",
    });
  } catch (error) {
    console.error("Delete Feedback Error:", error);
    return res.status(500).json({
      message: "Unable to delete feedback",
    });
  }
};