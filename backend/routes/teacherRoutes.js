const express = require("express");
const router = express.Router();

const {
  addTeacher,
  getTeacher,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
  
} = require("../controllers/teacherController");

// CREATE TEACHER PROFILE
router.post("/", addTeacher);

// GET ALL TEACHERS
router.get("/", getTeacher);

// GET SINGLE TEACHER
router.get("/:id", getTeacherById);

// UPDATE TEACHER
router.put("/:id", updateTeacher);

// DELETE TEACHER
router.delete("/:id", deleteTeacher);

module.exports = router;