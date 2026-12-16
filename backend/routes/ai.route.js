import express from "express";
import {
  summarizeBlog,
  askBlogAI,
  aiWritingAssistant,
   generateDailyBrief,
} from "../controller/ai.controller.js";
import { isAuthenticated } from "../middleware/authUser.js";

const router = express.Router();

router.post("/summarize/:id", isAuthenticated, summarizeBlog);
router.post("/ask/:id", isAuthenticated, askBlogAI);
router.post("/writing", isAuthenticated, aiWritingAssistant);
router.get("/daily-brief", isAuthenticated, generateDailyBrief);

export default router;
