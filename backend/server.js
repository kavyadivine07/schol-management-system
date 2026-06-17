require("dotenv").config();


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors")


const authRoutes= require("./routes/authRoutes")
const timetableRoutes= require("./routes/timetableRoutes")
const teacherRoutes= require("./routes/teacherRoutes")
const studentRoutes= require("./routes/studentRoutes")
const leaveRoutes = require("./routes/leaveRoutes")
const resultRoutes = require("./routes/resultRoutes");
const classRoutes = require("./routes/classRoutes");
const examRoutes = require("./routes/examRoutes")
const studentLeaveRoutes= require("./routes/studentLeaveRoutes")
const attendanceRoutes= require("./routes/attandanceRoutes")
const profileRoutes= require("./routes/profileRoutes")

//app creation
const app = express();


//middleware

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));


//Database connection

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("mongodb connected")
     console.log("Database:", mongoose.connection.name);
})
.catch((err)=>{
    console.log("error while connecting",err);

})


//Routes
app.use("/api/auth",authRoutes);
app.use("/api/timetable",timetableRoutes);
app.use("/api/teachers",teacherRoutes)
app.use("/api/students",studentRoutes)
app.use("/api/leaves", leaveRoutes);
app.use("/api/results", resultRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/exams",examRoutes);
app.use("/api/student-leaves",studentLeaveRoutes)
app.use("/api/attandance", attendanceRoutes)
app.use("/api/profile", profileRoutes);




//error handling middleware



//40 handler


const PORT= process.env.PORT || 5050;
app.listen(PORT,()=>{
    console.log(`server running on port :${PORT}`)
});
