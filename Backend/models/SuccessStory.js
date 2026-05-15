const mongoose = require("mongoose");

const successStorySchema = new mongoose.Schema(
  {
    image: {
      type: String,
      default: "",
    },
    video: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SuccessStory", successStorySchema);