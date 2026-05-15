const express = require("express");

const multer = require("multer");

const {
  createSkill,
  getSkills,
  deleteSkill
} = require("../controllers/bakeskillcontroller");

const router = express.Router();

// IMAGE STORAGE
const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, "uploads");
  },

  filename: (req, file, cb) => {

    cb(
      null,
      Date.now() +
      file.originalname
    );
  }
});

const upload = multer({
  storage
});

// ROUTES
router.post(
  "/add",
  upload.single("image"),
  createSkill
);

router.get(
  "/",
  getSkills
);

router.delete(
  "/:id",
  deleteSkill
);

module.exports = router;