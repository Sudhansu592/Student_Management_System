const Student = require("../models/Student");

exports.getStudents = async (req, res) => {
  res.json(await Student.find());
};

exports.createStudent = async (req, res) => {
  res.json(await Student.create(req.body));
};

exports.updateStudent = async (req, res) => {
  res.json(
    await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
};

exports.deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted" });
};
