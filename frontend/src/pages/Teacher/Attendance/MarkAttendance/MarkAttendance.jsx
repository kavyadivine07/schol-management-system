import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";

function MarkAttendance() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const daysInMonth = 31;

  useEffect(() => {
    axios.get("http://localhost:5050/api/classes")
      .then(res => setClasses(res.data.classes || []));
  }, []);

  useEffect(() => {
    axios.get("http://localhost:5050/api/students")
      .then(res => setStudents(res.data.students || []));
  }, []);

  const handleClassChange = (value) => {
    setSelectedClass(value);

    const filtered = students.filter(
      (s) => s.className === value
    );

    setFilteredStudents(filtered);
  };

  const markAttendance = async (student, day) => {
    await axios.post("http://localhost:5050/api/attendance/mark", {
      studentId: student._id,
      studentName: student.name,
      className: student.className,
      date: `${day}-${selectedMonth}`,
      month: selectedMonth,
      status: "Present",
      role: "teacher",
    });

    alert("Marked");
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="attendance-page">

        <h2>Mark Attendance</h2>

        <select onChange={(e) => handleClassChange(e.target.value)}>
          <option>Select Class</option>
          {classes.map(c => (
            <option key={c._id} value={c.className}>
              {c.className}
            </option>
          ))}
        </select>

        <select onChange={(e) => setSelectedMonth(e.target.value)}>
          <option>Select Month</option>
          <option>January</option>
          <option>February</option>
          <option>March</option>
        </select>

        <table border="1">
          <thead>
            <tr>
              <th>Name</th>
              {[...Array(daysInMonth)].map((_, i) => (
                <th key={i}>{i + 1}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredStudents.map(student => (
              <tr key={student._id}>
                <td>{student.name}</td>

                {[...Array(daysInMonth)].map((_, day) => (
                  <td
                    key={day}
                    onClick={() => markAttendance(student, day + 1)}
                    style={{ cursor: "pointer" }}
                  >
                    -
                  </td>
                ))}
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </>
  );
}

export default MarkAttendance;