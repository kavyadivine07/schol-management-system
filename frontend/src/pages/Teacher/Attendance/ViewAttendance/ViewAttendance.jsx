import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";


function TeacherViewAttendance() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);

  const [selectedClass, setSelectedClass] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const [attendanceData, setAttendanceData] = useState([]);

  // ---------------- LOAD CLASSES ----------------
  useEffect(() => {
    axios.get("http://localhost:5050/api/classes")
      .then(res => setClasses(res.data.classes || []))
      .catch(err => console.log(err));
  }, []);

  // ---------------- LOAD STUDENTS ----------------
  useEffect(() => {
    axios.get("http://localhost:5050/api/students")
      .then(res => setStudents(res.data.students || []))
      .catch(err => console.log(err));
  }, []);

  // ---------------- CLASS FILTER ----------------
  const handleClassChange = (className) => {
    setSelectedClass(className);

    const filtered = students.filter(
      (s) => s.className === className
    );

    setFilteredStudents(filtered);
  };

  // ---------------- FETCH ATTENDANCE ----------------
  const fetchAttendance = async () => {
    try {
      if (!selectedClass || !selectedMonth) return;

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
      (a) =>
        a.studentId === studentId &&
        a.date === date
    );

    return record?.status;
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="attendance-page">

        <h2>Teacher - View Attendance</h2>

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

        <button onClick={fetchAttendance}>
          Load Attendance
        </button>

        {/* TABLE */}
        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Total Present</th>
                <th>Total Absent</th>
                <th>Percentage</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => {
                let present = 0;
                let absent = 0;

                for (let i = 1; i <= 31; i++) {
                  const status = getStatus(student._id, i);

                  if (status === "Present") present++;
                  if (status === "Absent") absent++;
                }

                const total = present + absent;
                const percent =
                  total === 0 ? 0 : Math.round((present / total) * 100);

                return (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td style={{ color: "green" }}>{present}</td>
                    <td style={{ color: "red" }}>{absent}</td>
                    <td>{percent}%</td>
                  </tr>
                );
              })}
            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default TeacherViewAttendance;