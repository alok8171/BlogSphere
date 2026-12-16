
import { Blog } from "../models/blog.model.js";
import { GoogleGenAI } from "@google/genai";

// Gemini AI configuration
const getAI = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is missing in environment variables");
  }

  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
};

// FEATURE 1: SUMMARIZE BLOG
export const summarizeBlog = async (req, res) => {
  try {
    const { id } = req.params;

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const ai = getAI();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
Summarize the following blog in simple English.
Also provide 4-5 key takeaways and its main message.

Blog title: ${blog.title}

Blog content:
${blog.about}
`,
    });

    return res.status(200).json({
      message: "Blog summarized successfully",
      summary: response.text,
    });
  } catch (error) {
    console.error("Summarize Blog Error:", error.message);

    return res.status(500).json({
      message: "Failed to summarize blog",
    });
  }
};

// FEATURE 2: ASK BLOG AI
export const askBlogAI = async (req, res) => {
  try {
    const { id } = req.params;
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        message: "Please provide a question",
      });
    }

    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }

    const ai = getAI();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
You are BlogSphere AI.
Answer the user's question using the blog content below.
If the answer is not present in the blog, clearly say so.

Blog title: ${blog.title}
Blog content:
${blog.about}

User question:
${question}
`,
    });

    return res.status(200).json({
      message: "Answer generated successfully",
      answer: response.text,
    });
  } catch (error) {
    console.error("Ask Blog AI Error:", error.message);

    return res.status(500).json({
      message: "Failed to generate answer",
    });
  }
};

// FEATURE 3: AI WRITING ASSISTANT
export const aiWritingAssistant = async (req, res) => {
  try {
    const { action, title, content, category } = req.body;

    if (!action) {
      return res.status(400).json({
        message: "Please provide an AI action",
      });
    }

    const ai = getAI();

    let prompt = "";

    switch (action) {
      case "generate":
        prompt = `
Write a complete blog article.
Title: ${title || ""}
Category: ${category || ""}
Use simple, engaging English with suitable headings.
`;
        break;

      case "improve":
        prompt = `
Improve the following blog content.
Make it clearer, more engaging and well structured.
Preserve its original meaning.

${content || ""}
`;
        break;

      case "grammar":
        prompt = `
Correct grammar and spelling mistakes.
Do not change the original meaning.

${content || ""}
`;
        break;

      case "title":
        prompt = `
Generate an attractive title and short description
for the following blog content.

${content || ""}
`;
        break;

      default:
        return res.status(400).json({
          message: "Invalid AI action",
        });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return res.status(200).json({
      message: "AI content generated successfully",
      result: response.text,
    });
  } catch (error) {
    console.error("AI Writing Assistant Error:", error.message);

    return res.status(500).json({
      message: "AI writing assistant failed",
    });
  }
};

// FEATURE 4: DAILY BRIEF

export const generateDailyBrief = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .sort({ _id: -1 })
      .limit(8)
      .select("title category about blogImage adminName");

    if (!blogs.length) {
      return res.status(200).json({
        message: "No articles available",
        briefs: [],
      });
    }

    let aiSummaries = [];

    try {
      const ai = getAI();

      const articles = blogs.map((blog, index) => ({
        index,
        title: blog.title,
        category: blog.category,
        content: (blog.about || "").slice(0, 2500),
      }));

      const prompt = `
You are an editorial assistant for BlogSphere.

Create a 35-45 word summary for each article.
Use simple English. Do not add facts.
Return valid JSON only in this format:
{
  "briefs": [
    { "index": 0, "summary": "Summary here" }
  ]
}

ARTICLES:
${JSON.stringify(articles)}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
      });

      const cleanedText = (response.text || "")
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

      const parsed = JSON.parse(cleanedText);
      aiSummaries = parsed.briefs || [];

    } catch (aiError) {
      console.error("Gemini unavailable, using fallback summaries:", aiError.message);
    }

    const briefs = blogs.map((blog, index) => {
      const aiSummary = aiSummaries.find(
        (item) => item.index === index
      )?.summary;

      const fallbackSummary = (blog.about || "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 250);

      return {
        _id: blog._id,
        title: blog.title,
        category: blog.category,
        image: blog.blogImage?.url || "",
        author: blog.adminName || "Editorial Team",
        summary: aiSummary || fallbackSummary,
      };
    });

    return res.status(200).json({
      message: "Daily Brief generated successfully",
      briefs,
    });

  } catch (error) {
    console.error("Daily Brief Error:", error.message);

    return res.status(500).json({
      message: "Failed to load Daily Brief",
    });
  }
};
