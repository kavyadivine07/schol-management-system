const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
  className: {
    type: String,
    required: true
  },
    startDate: {
    type: String,
    required: true,
  },

  timetable: {
    type: Object,
    required: true
  }
});

module.exports = mongoose.model(
  "Timetable",
  timetableSchema
);