const Exam = require("../models/Exam");

const addExam = async (req, res) => {
  try {
    const exam = await Exam.create(req.body);

    res.status(201).json({
      success: true,
      exam
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getExams = async (req, res) => {
  try {
    const exams = await Exam.find();

    res.status(200).json({
      success: true,
      exams
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deleteExam = async (req, res) => {
  try {
    await Exam.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Exam Deleted"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const getExamById = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id);

    if (!exam) {
      return res.status(404).json({ message: "Exam not found" });
    }

    res.json({ exam });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateExam = async (req, res) => {
  try {
    const updatedExam = await Exam.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedExam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found"
      });
    }

    res.status(200).json({
      success: true,
      exam: updatedExam
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  addExam,
  getExams,
  deleteExam,
  getExamById,
  updateExam
};