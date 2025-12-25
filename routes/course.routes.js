const router = require("express").Router();
const Course = require("../models/Course");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

router.get("/", auth, role(["admin", "student"]), async (req, res) => {
  res.json(await Course.find());
});

router.post("/", auth, role(["admin"]), async (req, res) => {
  res.json(await Course.create(req.body));
});

module.exports = router;
