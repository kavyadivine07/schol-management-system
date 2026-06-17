const Attendance = require("../models/Attendance");

// GET FILTERED
const getAttendance = async (req, res) => {
  try {
    const { className, month } = req.query;

    const data = await Attendance.find({
      className,
      month,
    });

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// MARK
const markAttendance = async (req, res) => {
  try {
    const newData = await Attendance.create(req.body);
    res.json({ success: true, newData });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAttendance, markAttendance };