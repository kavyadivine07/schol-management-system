// ADD STUDENT
const User = require("../models/User");
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

const addStudent = async (req, res) => {
  try {
    const { name, email, className, rollNumber, address, phone } = req.body;

    console.log("ADD STUDENT API HIT");

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash("1234", 10);

    // 👇 THIS IS WHERE IT MUST BE
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student",
    });

    console.log("USER CREATED:", user);

    const student = await Student.create({
      userId: user._id,
      name,
      email,
      className,
      rollNumber,
      address,
      phone,
    });

    res.status(201).json({
      success: true,
      student,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
// GET ALL STUDENTS
const getStudent = async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      students,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    // const student = await Student.findOne({
    //   userId: req.params.id,
    // });

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: err.message,
    });
}
};

// UPDATE STUDENT
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE STUDENT
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
  addStudent,
  getStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
};