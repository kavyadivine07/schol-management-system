const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    studentName: {
      type: String,
      required: true,
    },

    rollNumber: {
      type: Number,
      required: true,
    },

    className: {
      type: String,
      required: true,
    },
    examId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Exam",
  required: true
},

examName: {
  type: String,
  
},
    marks: [
      {
        subject: String,
        mark: Number,
      },
    ],

    total: Number,

    grade: String,
  },
  {
    timestamps: true,
  }
);
resultSchema.index({ studentId: 1, examId: 1 }, { unique: true });

module.exports = mongoose.model("Result", resultSchema);