const express = require("express");

const router = express.Router();

const {
  addExam,
  getExams,
  deleteExam,
  getExamById,
  updateExam
} = require("../controllers/examController");

router.post("/", addExam);
router.get("/", getExams);
router.delete("/:id", deleteExam);
router.get("/:id",getExamById)
router.put("/:id",updateExam)

module.exports = router;