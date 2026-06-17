import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import "./Attendance.css";

function Attendance() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="attendance-page">

        <h1>Attendance Management</h1>

        <div className="attendance-cards">

          <div
            className="attendance-card"
            onClick={() => navigate("/admin/student-attendance")}
          >
            <h2>Student attendance</h2>
            <p>Mark and view student attendance</p>
          </div>

          <div
            className="attendance-card"
            onClick={() => navigate("/admin/teacher-attendance")}
          >
            <h2>Teacher Attendance</h2>
            <p>Mark and view Teacher attendace</p>
          </div>

        </div>

      </div>
    </>
  );
}

export default Attendance;