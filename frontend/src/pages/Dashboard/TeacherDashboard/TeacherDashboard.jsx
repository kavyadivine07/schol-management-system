import { useEffect, useState } from "react";
import axios from "axios";
import "./TeacherDashboard.css"

function TeacherDashboard() {
  const [periodCount, setPeriodCount] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const teacherId = localStorage.getItem("teacherId");

      const res = await axios.get(
        `http://localhost:5050/api/timetable/teacher/${teacherId}`
      );

      const timetable = res.data.timetable || [];

      let count = 0;

      timetable.forEach((item) => {
        Object.values(item.timetable || {}).forEach((day) => {
          count += Object.keys(day || {}).length;
        });
      });

      setPeriodCount(count);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="dash-container">
      <h1>Teacher Dashboard </h1>

      <div className="cards">
        <div className="card purple">
          <h3>Total Periods Assigned</h3>
          <p>{periodCount}</p>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;