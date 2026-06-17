const express = require("express");

const router = express.Router();

const {
  addResult,
  getResults,
  deleteResult,
  updateResult,
  getStudentResults

} = require("../controllers/resultController");

router.post("/", addResult);

router.get("/", getResults);

router.delete("/:id", deleteResult);

router.put("/:id",updateResult)

// Student result route
router.get("/student/:studentId", getStudentResults);




module.exports = router;