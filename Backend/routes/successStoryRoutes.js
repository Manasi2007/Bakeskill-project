const express = require("express");
const multer = require("multer");

const {
  addSuccessStory,
  getSuccessStories,
  deleteSuccessStory,
} = require("../controllers/successStoryController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "successUploads/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post(
  "/add",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  addSuccessStory
);

router.get("/", getSuccessStories);

router.delete("/:id", deleteSuccessStory);

module.exports = router;