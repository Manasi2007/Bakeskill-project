require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

// ROUTES
const admissionRoutes = require("./routes/admissionRoutes");
const facilityRoutes = require("./routes/facilityRoutes");
const successStoryRoutes = require("./routes/successStoryRoutes");
const bakeSkillRoute = require("./routes/bakeskillRoute");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folders
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/images", express.static(path.join(__dirname, "images")));
app.use("/successUploads", express.static(path.join(__dirname, "successUploads")));

// Create folders if not exist
const folders = ["uploads", "images", "successUploads"];

folders.forEach((folder) => {
  const p = path.join(__dirname, folder);
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p);
  }
});

// ROUTES (IMPORTANT FIX HERE)
app.use("/api/admission", admissionRoutes);
app.use("/api/facilities", facilityRoutes);   // ✅ FIXED
app.use("/api/success-story", successStoryRoutes);
app.use("/api/bakeskills", bakeSkillRoute);

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

// Server
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});