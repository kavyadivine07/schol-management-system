const StudentLeave = require("../models/StudentLeave");

const applyStudentLeave = async (req, res) => {
  try {
    const { studentId, studentName, fromDate, toDate, reason } = req.body;

    const leave = await StudentLeave.create({
      studentId,
      studentName,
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

const getStudentLeaves = async (req, res) => {
  try {
    const leaves = await StudentLeave.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      leaves,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyStudentLeaves = async (req, res) => {
  try {
    const studentId = req.user.id;

    const leaves = await StudentLeave.find({ studentId });

    res.json({
      success: true,
      leaves,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateStudentLeaveStatus = async (req, res) => {
  try {
    const leave = await StudentLeave.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({
      success: true,
      leave,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  applyStudentLeave,
  getStudentLeaves,
  getMyStudentLeaves,
  updateStudentLeaveStatus,
};