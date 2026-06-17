const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  studentName: String,
  className: String,

  date: String, 
  month: String,

  status: {
    type: String,
    enum: ["Present", "Absent"],
    required: true,
  },

  markedBy: String,
  role: String,
});

module.exports = mongoose.model("Attendance", attendanceSchema);