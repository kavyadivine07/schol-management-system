import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import "./AddResult.css";
import { useNavigate } from "react-router-dom";

function AddResult() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [exams, setExams] = useState([]);

  const [selectedClass, setSelectedClass] = useState("");
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [subjects, setSubjects] = useState([]);
  const [marks, setMarks] = useState({});
  const [selectedExam, setSelectedExam] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
    fetchClasses();
    fetchExams();
  }, []);

  // ---------------- FETCH DATA ----------------
  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5050/api/students");
    setStudents(res.data.students || []);
  };

  const fetchClasses = async () => {
    const res = await axios.get("http://localhost:5050/api/classes");
    setClasses(res.data.classes || []);
  };

  const fetchExams = async () => {
    const res = await axios.get("http://localhost:5050/api/exams");
    setExams(res.data.exams || []);
  };

  // ---------------- CLASS CHANGE ----------------
  const handleClassChange = (e) => {
    const className = e.target.value;

    setSelectedClass(className);

    const filtered = students.filter(
      (s) => s.className === className
    );

    setFilteredStudents(filtered);

    const classData = classes.find(
      (c) => c.className === className
    );

    setSubjects(classData?.subjects || []);

    setSelectedStudent(null);
    setMarks({});
    setSelectedExam(""); // reset exam
  };

  // ---------------- STUDENT CHANGE ----------------
  const handleStudentChange = (e) => {
    const student = students.find(
      (s) => s._id === e.target.value
    );

    setSelectedStudent(student || null);
  };

  // ---------------- MARK CHANGE ----------------
  const handleMarkChange = (subject, value) => {
    setMarks({
      ...marks,
      [subject]: Number(value),
    });
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedStudent || !selectedExam) {
      alert("Select student and exam");
      return;
    }

    const checkDuplicate = async () => {
  const res = await axios.get("http://localhost:5050/api/results");

  return res.data.results.find(
    (r) =>
      r.studentId === selectedStudent._id &&
      r.examId === selectedExam
  );
};

     const duplicate = await checkDuplicate();

  if (duplicate) {
    alert("Result already exists for this student & exam");
    return;
  }

    const marksArray = subjects.map((sub) => ({
      subject: sub,
      mark: marks[sub] || 0,
    }));

    const total = Object.values(marks).reduce(
      (a, b) => a + Number(b),
      0
    );

    const percentage = total / subjects.length;

    let grade = "Fail";
    if (percentage >= 40) grade = "Pass";
    

    const resultData = {
      studentId: selectedStudent._id,
      studentName: selectedStudent.name,
      rollNumber: selectedStudent.rollNumber,
      className: selectedStudent.className,

      examId: selectedExam,
      examName: selectedExam.examName,
      marks: marksArray,
      total,
      grade,
    };

    console.log("SEND DATA:", resultData);

    try {
      await axios.post(
        "http://localhost:5050/api/results",
        resultData
      );

      alert("Result Added Successfully");
      navigate("/admin/view-result");
    } catch (error) {
      console.log(
        "ERROR:",
        error.response?.data || error.message
      );
    }
  };

  // ---------------- UI ----------------
  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="result-container">
        <h1>Add Result</h1>

        <form className="result-form" onSubmit={handleSubmit}>

          {/* CLASS */}
          <label>Class</label>
          <select value={selectedClass} onChange={handleClassChange}>
            <option value="">Select Class</option>
            {classes.map((c) => (
              <option key={c._id} value={c.className}>
                {c.className}
              </option>
            ))}
          </select>

          {/* STUDENT */}
          <label>Student</label>
          <select onChange={handleStudentChange}>
            <option value="">Select Student</option>
            {filteredStudents.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>

          {/* EXAM (FILTERED BY CLASS) */}
          <label>Exam</label>
          <select
            value={selectedExam}
            onChange={(e) => setSelectedExam(e.target.value)}
          >
            <option value="">Select Exam</option>

            {exams
              .filter((e) => e.className === selectedClass)
              .map((e) => (
                <option key={e._id} value={e._id}>
                  {e.examName}
                </option>
              ))}
          </select>

          {/* MARKS */}
          {selectedStudent &&
            subjects.map((sub) => (
              <div key={sub}>
                <label>{sub}</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  onChange={(e) =>
                    handleMarkChange(sub, e.target.value)
                  }
                />
              </div>
            ))}

          <button type="submit">Save Result</button>
        </form>
      </div>
    </>
  );
}

export default AddResult;