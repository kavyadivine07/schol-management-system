const express = require("express");
const router = express.Router();

const {
  applyStudentLeave,
  getStudentLeaves,
  getMyStudentLeaves,
  updateStudentLeaveStatus,
} = require("../controllers/studentLeaveController");

const protect = require("../middleware/auth");
const authorize = require("../middleware/role");

router.post("/", applyStudentLeave);

router.get("/", getStudentLeaves);

router.get("/my",  getMyStudentLeaves);

router.put("/:id", updateStudentLeaveStatus);

module.exports = router;