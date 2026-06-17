const express = require("express");
const router = express.Router();

const { login}= require("../controllers/authController")

// const {
//   login,
//   setPassword,
//   createUserByAdmin,
// } = require("../controllers/authController");

const protect = require("../middleware/auth");
const authorize = require("../middleware/role");

// ---------------- LOGIN (ALL USERS) ----------------
router.post("/login", login);

// // ---------------- SET PASSWORD ----------------
// router.post("/set-password", setPassword);

// // ---------------- ADMIN ONLY CREATE USER ----------------
// router.post(
//   "/admin-create-user",
//   protect,
//   authorize("admin"),
//   createUserByAdmin
// );

// // ---------------- PROFILE ----------------
// router.get("/profile", protect, (req, res) => {
//   res.json({
//     success: true,
//     user: req.user,
//   });
// });

module.exports = router;
