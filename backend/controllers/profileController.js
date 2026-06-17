const User = require("../models/User");
const Teacher = require("../models/Teacher");
const Student = require("../models/Student");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    let profile = null;

    if (user.role === "teacher") {
      profile = await Teacher.findOne({ userId: user._id });
    }

    if (user.role === "student") {
      profile = await Student.findOne({ userId: user._id });
    }

    res.status(200).json({
      success: true,
      user,
      profile,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {

    const { name, email } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        email,
      },
      { new: true }
    ).select("-password");

    res.status(200).json({
      success: true,
      user,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
};