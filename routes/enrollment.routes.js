const router = require("express").Router();
const Enrollment = require("../models/Enrollment");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

router.post("/enroll/:courseId", auth, role(["student"]), async (req, res) => {
  const enrollment = await Enrollment.create({
    student: req.user.id,
    course: req.params.courseId
  });
  res.json(enrollment);
});

router.get("/my-courses", auth, role(["student"]), async (req, res) => {
  const courses = await Enrollment.find({ student: req.user.id })
    .populate("course");
  res.json(courses);
});

module.exports = router;
