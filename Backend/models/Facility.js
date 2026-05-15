const mongoose = require("mongoose");

const facilitySchema = new mongoose.Schema({
  facility: {
    type: String,
    required: true,
    enum: [
      "expert_trainers",
      "practical_training",
      "industry_visit",
      "certificate",
      "modern_lab",
      "hostel_facility",
    ],
  },

  title: String,
  description: String,

  image: String,
}, { timestamps: true });

module.exports = mongoose.model("Facility", facilitySchema);