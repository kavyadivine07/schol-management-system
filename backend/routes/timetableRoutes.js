const express= require("express");
const router= express.Router();

const{ addTimetable, 
    getTimetable,
    getTimetableByClass,
    getTimetableDates, 
    getTimetableByClassAndDate,
    getTeacherTimetable,
    getStudentTimetable,
    getTimetableById,
    updateTimetable,
    deleteTimetable
}= require("../controllers/timetableController");

router.post("/", addTimetable);

router.get("/teacher/:teacherId", getTeacherTimetable);

router.get("/student/:id", getStudentTimetable);

router.get("/edit/:id", getTimetableById);

router.put("/edit/:id", updateTimetable);

router.get("/dates/:className", getTimetableDates);

router.get("/:className/:startDate", getTimetableByClassAndDate);

router.get("/:className", getTimetableByClass);

router.get("/", getTimetable);
router.delete("/delete/:id",deleteTimetable)

module.exports= router;
