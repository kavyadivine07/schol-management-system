const User = require("../models/User");
const Teacher = require("../models/Teacher");
const bcrypt = require("bcryptjs");

// CREATE TEACHER
const addTeacher = async (req, res) => {
  try {
    const { name, email, employeeId, subject, salary, address } = req.body;

    // check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // create login user
    const hashedPassword = await bcrypt.hash("1234", 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "teacher",
    });

    // create teacher profile
    const teacher = await Teacher.create({
      userId: user._id,
      name,
      email,
      employeeId,
      subject,
      salary,
      address,
    });

    res.status(201).json({
      success: true,
      teacher,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL TEACHERS
const getTeacher = async (req, res) => {
  try {
    const teachers = await Teacher.find().populate("userId");

    res.status(200).json({
      success: true,
      teachers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
const getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id).populate("userId");

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({
      success: true,
      teacher,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE TEACHER
const updateTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({
      success: true,
      teacher,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE TEACHER
const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findByIdAndDelete(req.params.id);

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({
      success: true,
      message: "Teacher deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addTeacher,
  getTeacher,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
};