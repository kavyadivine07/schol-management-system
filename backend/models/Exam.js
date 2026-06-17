const mongoose = require("mongoose");

const examSchema = new mongoose.Schema(
{
  examName: {
    type: String,
    required: true
  },

  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true
  },

  className: {
    type: String,
    required: true
  },

  examDate: {
    type: Date,
    required: true
  },

  status: {
    type: String,
    enum: ["upcoming", "completed"],
    default: "upcoming"
  }
},
{
  timestamps: true
});

module.exports = mongoose.model("Exam", examSchema);