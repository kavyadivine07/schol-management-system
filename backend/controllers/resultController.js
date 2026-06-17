const Result = require("../models/Result");


const addResult = async (req, res) => {
  try {
    const { studentId, examId } = req.body;

    // 🔥 CHECK DUPLICATE
    const existing = await Result.findOne({
      studentId,
      examId,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Result already exists for this student in this exam",
      });
    }

    const result = await Result.create(req.body);

    res.status(201).json({
      success: true,
      result,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getResults = async (req, res) => {
  try {
    const results = await Result.find()
     .populate("examId");
    res.status(200).json({
      success: true,
      results,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


const deleteResult = async (req, res) => {
  try {
    await Result.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Result Deleted"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
const updateResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      result
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET student results
const getStudentResults = async (req, res) => {
  try {
    const { studentId } = req.params;

    const results = await Result.find({
      studentId: studentId,
    }).populate("examId");

    res.json({ results });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



module.exports = {
  addResult,
  getResults,
  deleteResult,
  updateResult,
  getStudentResults,
  
  

};