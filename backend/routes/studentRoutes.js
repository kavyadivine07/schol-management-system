const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
  
} = require("../controllers/studentController");

// CREATE
router.post("/", addStudent);

// GET ALL
router.get("/", getStudent);

// GET BY ID
router.get("/:id", getStudentById);

// UPDATE
router.put("/:id", updateStudent);

// DELETE
router.delete("/:id", deleteStudent);

module.exports = router;