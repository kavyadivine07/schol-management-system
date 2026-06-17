import Navbar from "../../../components/Navbar/Navbar";
import Sidebar from "../../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";


function TeacherAttendanceHome() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="attendance-home">

        <h1>Attendance Management</h1>

        <div className="attendance-cards">

          <div
            className="attendance-card"
            onClick={() => navigate("/teacher/attendance/mark")}
          >
            <h2>Mark Attendance</h2>
            <p>Take daily student attendance</p>
          </div>

          <div
            className="attendance-card"
            onClick={() => navigate("/teacher/attendance/view")}
          >
            <h2>View Attendance</h2>
            <p>Check attendance records</p>
          </div>

        </div>

      </div>
    </>
  );
}

export default TeacherAttendanceHome;