const SuccessStory = require("../models/SuccessStory");

const addSuccessStory = async (req, res) => {
  try {
    const image = req.files?.image?.[0]?.filename || "";
    const video = req.files?.video?.[0]?.filename || "";

    const newStory = new SuccessStory({
      image,
      video,
    });

    await newStory.save();

    res.status(201).json({
      success: true,
      message: "Success Story Uploaded",
      data: newStory,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getSuccessStories = async (req, res) => {
  try {
    const stories = await SuccessStory.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: stories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteSuccessStory = async (req, res) => {
  try {
    await SuccessStory.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addSuccessStory,
  getSuccessStories,
  deleteSuccessStory,
};