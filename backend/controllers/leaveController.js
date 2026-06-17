const Leave = require("../models/Leave");

// APPLY LEAVE (Teacher)
const applyLeave = async (req, res) => {
  try {
    const { teacherId, teacherName, fromDate, toDate, reason } = req.body;

    const leave = await Leave.create({
      teacherId,
      teacherName,
      fromDate,
      toDate,
      reason,
    });

    res.status(201).json({
      success: true,
      leave,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL LEAVES (Admin)
const getLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      leaves,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE STATUS (Admin)
const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.status(200).json({
      success: true,
      leave,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// TEACHER - MY LEAVES
const getMyLeaves = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const leaves = await Leave.find({ teacherId });

    res.status(200).json({
      success: true,
      leaves,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  applyLeave,
  getLeaves,
  updateLeaveStatus,
  getMyLeaves,
};