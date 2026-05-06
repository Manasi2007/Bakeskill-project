const mongoose = require("mongoose");

const facilitySchema = new mongoose.Schema({
  title: String,
  desc: String,
  images: [String]
});

module.exports = mongoose.model("Facility", facilitySchema);