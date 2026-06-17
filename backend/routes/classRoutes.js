const express = require("express");
const router = express.Router();

const {
  addClass,
  getClasses,
  updateClass,
  deleteClass,
} = require("../controllers/classController");

router.post("/", addClass);
router.get("/", getClasses);
router.put("/:id", updateClass);
router.delete("/:id", deleteClass);

module.exports = router;