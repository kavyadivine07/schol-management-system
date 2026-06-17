const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  name: {
    type: String,
    required: true,
  },

  rollNumber: {
    type: Number,
  },

  className: {
    type: String,
  },

  email: {
    type: String,
  },

  address: {
    type: String,
  },

  phone: {
    type: Number,
  },

  isRegistered: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Student", studentSchema);