import express from "express";
import {
  summarizeBlog,
  askBlogAI,
  aiWritingAssistant,
} from "../controller/ai.controller.js";
import { isAuthenticated } from "../middleware/authUser.js";

const router = express.Router();

router.post("/summarize/:id", isAuthenticated, summarizeBlog);
router.post("/ask/:id", isAuthenticated, askBlogAI);
router.post("/writing", isAuthenticated, aiWritingAssistant);

export default router;
