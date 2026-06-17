import { useEffect, useState } from "react";
import axios from "axios";
import "./TeacherAttendance.css";
import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";


function TeacherAttendance() {
  const [teachers, setTeachers] = useState([]);
  const [month, setMonth] = useState("");
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5050/api/teachers")
      .then(res => setTeachers(res.data.teachers || []));
  }, []);

  const toggleAttendance = (teacherId, day) => {
    const key = `${teacherId}_${day}`;

    setAttendance(prev => ({
      ...prev,
      [key]: prev[key] === "Present" ? "Absent" : "Present"
    }));
  };

  const daysInMonth = 30;

  return (
    <>
    <Navbar/>
    <Sidebar/>
    
    <div className="attendance-page">

      <h2>Teacher Attendance</h2>

      {/* MONTH */}
      <select onChange={(e) => setMonth(e.target.value)}>
        <option>Select Month</option>
        <option>January</option>
        <option>February</option>
        <option>March</option>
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
            {teachers.map(teacher => (
              <tr key={teacher._id}>
                <td>{teacher.name}</td>

                {[...Array(daysInMonth)].map((_, day) => {
                  const key = `${teacher._id}_${day + 1}`;

                  return (
                    <td
                      key={day}
                      onClick={() => toggleAttendance(teacher._id, day + 1)}
                      style={{
                        cursor: "pointer",
                        background:
                          attendance[key] === "Present"
                            ? "#22c55e"
                            : attendance[key] === "Absent"
                            ? "#ef4444"
                            : "white",
                        color: attendance[key] ? "white" : "black"
                      }}
                    >
                      {attendance[key] === "Present"
                        ? "P"
                        : attendance[key] === "Absent"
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

export default TeacherAttendance;