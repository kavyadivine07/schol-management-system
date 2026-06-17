const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    default: "",
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },

  password: {
    type: String,
    default: "",
  },

  role: {
    type: String,
    enum: ["admin", "teacher", "student"],
    required: true,
  },
});

module.exports = mongoose.model("User", userSchema);