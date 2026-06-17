import { useEffect, useState } from "react";
import { getTeachers, getStudents } from "../../../services/dashboardService";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [teacherCount, setTeacherCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const teachers = await getTeachers();
      const students = await getStudents();

      setTeacherCount(teachers.data.teachers?.length || 0);
      setStudentCount(students.data.students?.length || 0);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dash-container">
      <h1>Admin Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Teachers</h3>
          <p>{teacherCount}</p>
        </div>

        <div className="card">
          <h3>Total Students</h3>
          <p>{studentCount}</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;