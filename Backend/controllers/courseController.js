const Course = require("../models/course");

// ADD COURSE
exports.addCourse = async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
};

// GET COURSES
exports.getCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};