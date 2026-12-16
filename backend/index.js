
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import fileUpload from "express-fileupload";
import { v2 as cloudinary } from "cloudinary";
import cookieParser from "cookie-parser";
import cors from "cors";

import userRoute from "./routes/user.route.js";
import blogRoute from "./routes/blog.route.js";
import aiRoute from "./routes/ai.route.js";
import interactionRoute from "./routes/interaction.route.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 4001;
const MONGO_URL = process.env.MONGO_URI;

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);

// MongoDB Connection
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
  });

// API Routes
app.use("/api/users", userRoute);
app.use("/api/blogs", blogRoute);
app.use("/api/ai", aiRoute);
app.use("/api/interactions", interactionRoute);

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_SECRET_KEY,
});

// Start Server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
