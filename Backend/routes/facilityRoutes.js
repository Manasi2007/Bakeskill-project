const express = require("express");
const router = express.Router();
const Facility = require("../models/Facility");


router.get("/", async (req, res) => {
  try {
    const data = await Facility.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const data = await Facility.findById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const newFacility = new Facility(req.body);
    await newFacility.save();
    res.json(newFacility);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;