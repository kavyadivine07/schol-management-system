const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getLeaves,
  updateLeaveStatus,
  getMyLeaves,
} = require("../controllers/leaveController");

const protect = require("../middleware/auth");
const authorize = require("../middleware/role");

// Teacher apply leave
router.post("/", applyLeave);

// Admin view all leaves
router.get("/", getLeaves);

// Admin update status
router.put("/:id", updateLeaveStatus);

// Teacher view own leaves
router.get("/my",  getMyLeaves);

module.exports = router;