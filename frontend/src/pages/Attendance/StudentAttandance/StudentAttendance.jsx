import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import "./StudentAttendance.css";

function StudentAttendance() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const [attendanceData, setAttendanceData] = useState([]);

  const daysInMonth = 31;

  // ---------------- LOAD CLASSES ----------------
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await axios.get("http://localhost:5050/api/classes");
        setClasses(res.data.classes || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchClasses();
  }, []);

  // ---------------- LOAD STUDENTS ----------------
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get("http://localhost:5050/api/students");
        setStudents(res.data.students || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchStudents();
  }, []);

  // ---------------- CLASS CHANGE ----------------
  const handleClassChange = (className) => {
    setSelectedClass(className);

    const filtered = students.filter(
      (s) => s.className === className
    );

    setFilteredStudents(filtered);
  };

  // ---------------- LOAD ATTENDANCE ----------------
  useEffect(() => {
    const fetchAttendance = async () => {
      if (!selectedClass || !selectedMonth) return;

      try {
        const res = await axios.get(
          `http://localhost:5050/api/attendance?className=${selectedClass}&month=${selectedMonth}`
        );

        setAttendanceData(res.data.data || []);
      } catch (err) {
        console.log(err);
      }
    };

    fetchAttendance();
  }, [selectedClass, selectedMonth]);

  // ---------------- MARK ATTENDANCE ----------------
  const markAttendance = async (student, day) => {
    try {
      await axios.post("http://localhost:5050/api/attendance/mark", {
        studentId: student._id,
        studentName: student.name,
        className: student.className,
        date: `${day}-${selectedMonth}`,
        status: "Present",
        markedBy: "admin",
        role: "admin",
      });

      // refresh after save
      const res = await axios.get(
        `http://localhost:5050/api/attendance?className=${selectedClass}&month=${selectedMonth}`
      );

      setAttendanceData(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  // ---------------- GET STATUS ----------------
  const getStatus = (studentId, day) => {
    const date = `${day}-${selectedMonth}`;

    const record = attendanceData.find(
      (a) => a.studentId === studentId && a.date === date
    );

    return record?.status;
  };

  // ---------------- UI ----------------
  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="attendance-page">

        <h2>Student Attendance Management</h2>

        {/* CLASS */}
        <select onChange={(e) => handleClassChange(e.target.value)}>
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c._id} value={c.className}>
              {c.className}
            </option>
          ))}
        </select>

        {/* MONTH */}
        <select onChange={(e) => setSelectedMonth(e.target.value)}>
          <option value="">Select Month</option>
          <option>January</option>
          <option>February</option>
          <option>March</option>
          <option>April</option>
          <option>May</option>
          <option>June</option>
          <option>July</option>
          <option>August</option>
          <option>September</option>
          <option>October</option>
          <option>November</option>
          <option>December</option>
        </select>

        {/* TABLE */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>

                {[...Array(daysInMonth)].map((_, i) => (
                  <th key={i}>{i + 1}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student._id}>
                  <td>{student.name}</td>

                  {[...Array(daysInMonth)].map((_, day) => {
                    const status = getStatus(student._id, day + 1);

                    return (
                      <td
                        key={day}
                        onClick={() =>
                          markAttendance(student, day + 1)
                        }
                        style={{
                          cursor: "pointer",
                          background:
                            status === "Present"
                              ? "#22c55e"
                              : status === "Absent"
                              ? "#ef4444"
                              : "#f8fafc",
                          color: status ? "white" : "black",
                          fontWeight: "bold",
                        }}
                      >
                        {status === "Present"
                          ? "P"
                          : status === "Absent"
                          ? "A"
                          : "-"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </>
  );
}

export default StudentAttendance;