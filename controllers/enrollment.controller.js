const Enrollment = require("../models/Enrollment");

exports.enrollCourse = async (req, res) => {
  const enrollment = await Enrollment.create({
    student: req.user.id,
    course: req.params.courseId
  });
  res.json(enrollment);
};

exports.myCourses = async (req, res) => {
  const data = await Enrollment.find({ student: req.user.id })
    .populate("course");
  res.json(data);
};
