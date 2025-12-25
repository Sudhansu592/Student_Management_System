const router = require("express").Router();
const ctrl = require("../controllers/student.controller");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

router.use(auth, role(["admin"]));

router.get("/", ctrl.getStudents);
router.post("/", ctrl.createStudent);
router.put("/:id", ctrl.updateStudent);
router.delete("/:id", ctrl.deleteStudent);

module.exports = router;

