const express = require("express");
const router = express.Router();
const Facility = require("../models/Facility");
const upload = require("../middleware/upload");

// ADD
router.post("/add", upload.single("image"), async (req, res) => {
  try {
    const { facility, title, description } = req.body;

    if (!facility || !title || !description || !req.file) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newFacility = new Facility({
      facility,
      title,
      description,
      image: req.file.filename,
    });

    await newFacility.save();

    res.json(newFacility);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ALL
router.get("/all", async (req, res) => {
  const data = await Facility.find().sort({ createdAt: -1 });
  res.json(data);
});

// DELETE
router.delete("/delete/:id", async (req, res) => {
  await Facility.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// GET BY ID GROUP
router.get("/:facility", async (req, res) => {
  const data = await Facility.find({ facility: req.params.facility });
  res.json(data);
});

module.exports = router;