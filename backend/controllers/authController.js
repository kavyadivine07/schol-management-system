const User = require("../models/User");
const Teacher = require("../models/Teacher");
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("LOGIN BODY :",req.body)

    const account = await User.findOne({ email });
    console.log("Account data :",account)
    if (!account) {
      return res.status(400).json({
        message: "Invalid email",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      account.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    let teacherProfile = null;

    if (account.role === "teacher") {
      teacherProfile = await Teacher.findOne({
        userId: account._id,
      });
    }

    const token = jwt.sign(
      {
        id: account._id,
        role: account.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "10d",
      }
    );

    res.status(200).json({
      success: true,
      token,
      user: account,
      teacherProfile,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  login,
};