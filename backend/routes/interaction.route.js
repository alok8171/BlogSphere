
import express from "express";
import {
  toggleLike,
  getLikeDetails,
  addComment,
  getComments,
  deleteComment,
  submitFeedback,
  getAllFeedback,
  deleteFeedback,
} from "../controller/interaction.controller.js";
import {
  isAuthenticated,
  isAdmin,
} from "../middleware/authUser.js";

const router = express.Router();

// Like / Unlike
router.post("/like/:id", isAuthenticated, toggleLike);
router.get("/likes/:id", isAuthenticated, getLikeDetails);

// Comments
router.post("/comment/:id", isAuthenticated, addComment);
router.get("/comments/:id", getComments);
router.delete("/comment/:commentId", isAuthenticated, deleteComment);

// Private Feedback
router.post("/feedback/:id", isAuthenticated, submitFeedback);

// ADMIN ONLY - PRIVATE FEEDBACK MANAGEMENT
router.get("/admin/feedback", isAuthenticated, isAdmin("admin"), getAllFeedback);
router.delete("/admin/feedback/:feedbackId", isAuthenticated, isAdmin("admin"), deleteFeedback);

export default router;
