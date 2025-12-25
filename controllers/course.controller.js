const Course = require("../models/Course");

exports.getCourses = async (req, res) => {
  res.json(await Course.find());
};

exports.createCourse = async (req, res) => {
  res.json(await Course.create(req.body));
};
