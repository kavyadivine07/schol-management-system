const Timetable= require("../models/Timetable");
const Teacher = require("../models/Teacher")

//Add timetable

const addTimetable=async(req,res)=>{
    try{
        const timetable= await Timetable.create(req.body);

        res.status(201).json({
            success:true,
            timetable,
        });
    }catch(error){
        res.status(500).json({
            message: error.message,
        });


    }
}

//view timetable

const getTimetable= async(req,res)=>{
    try{
        const tt= await Timetable.find();
        res.json({tt})

    }catch(err){
        res.status(500).json({message:err.message})
    }
}

const getTimetableByClass = async (req, res) => {
  try {
    const timetable = await Timetable.findOne({
      className: req.params.className,
    });

    if (!timetable) {
      return res.status(404).json({
        message: "No timetable found",
      });
    }

    res.status(200).json(timetable);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getTimetableDates = async (req, res) => {
  try {
    const dates = await Timetable.find(
      { className: req.params.className },
      { startDate: 1, _id: 0 }
    );

    res.json(dates);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getTimetableByClassAndDate = async (
  req,
  res
) => {
  try {
    const timetable = await Timetable.findOne({
      className: req.params.className,
      startDate: req.params.startDate,
    });

    res.json(timetable);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getTeacherTimetable = async (req, res) => {
  try {

    console.log("PARAM:", req.params.teacherId);

   

    const teacher = await Teacher.findById(
  req.params.teacherId
);

    console.log("TEACHER:", teacher);

    if (!teacher) {
      return res.status(404).json({
        message: "Teacher not found",
      });
    }

    const timetables = await Timetable.find();

    const myPeriods = [];

    timetables.forEach((tt) => {
      Object.keys(tt.timetable).forEach((day) => {
        Object.keys(tt.timetable[day]).forEach((period) => {

          const value = tt.timetable[day][period];

          if (
            value &&
            value.toLowerCase().includes(
              teacher.name.toLowerCase()
            )
          ) {
            myPeriods.push({
              className: tt.className,
              startDate: tt.startDate,
              day,
              period,
              subject: value,
            });
          }
        });
      });
    });

    res.status(200).json({
      success: true,
      timetable: myPeriods,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};


const getStudentTimetable = async (req, res) => {
  try {
    const studentId = req.params.id;

    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const timetable = await Timetable.find({
      className: student.className,
    }).sort({ startDate: 1 });

    res.status(200).json({
      success: true,
      className: student.className,
      timetable,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET SINGLE TIMETABLE
const getTimetableById = async (req, res) => {
  try {
    const timetable = await Timetable.findById(req.params.id);

    if (!timetable) {
      return res.status(404).json({
        message: "Timetable not found",
      });
    }

    res.status(200).json({
      success: true,
      timetable,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// UPDATE TIMETABLE
const updateTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      timetable,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
const deleteTimetable = async (req, res) => {
  try {
    await Timetable.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Timetable deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};


module.exports={
    addTimetable,
    getTimetable,
    getTimetableByClass,
    getTimetableDates,
    getTimetableByClassAndDate,
    getTeacherTimetable,
    getStudentTimetable,
    getTimetableById,
    updateTimetable,
    deleteTimetable,
    

    
    
}