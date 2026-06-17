import "./dashboard.css"
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard/AdminDashboard";
import TeacherDashboard from "./TeacherDashboard/TeacherDashboard";
import StudentDashboard from "./StudentDashboard/StudentDashboard"



function Dashboard() {
  const role = localStorage.getItem("role");

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="dashboard-content">
        {role === "admin" && <AdminDashboard />}
        {role === "teacher" && <TeacherDashboard />}
        {role === "student" && <StudentDashboard />}
      </div>
    </>
  );
}
export default Dashboard;