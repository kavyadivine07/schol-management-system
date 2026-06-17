import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import days from "../../../../data/days";
import "./AddTimetable.css";
import { useNavigate } from "react-router-dom";


function AddTimetable() {
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [timetable, setTimetable] = useState({});
  const [startDate, setStartDate] = useState("");

  useEffect(() => {
    fetchClasses();
    fetchTeachers();
  }, []);
  const navigate= useNavigate()

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/classes");
      setClasses(res.data.classes || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/teachers");
      setTeachers(res.data.teachers || []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (day, period, value) => {
    setTimetable((prev) => ({
      ...prev,
      [day]: {
        ...(prev[day] || {}),
        [period]: value,
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5050/api/timetable", {
        className: selectedClass,
        startDate,
        timetable,
      });

      alert("Timetable Saved");
      navigate("/admin/timetable"); 
    } catch (err) {
      console.log(err);
      alert("Error Saving Timetable");
    }
  };

  const selectedClassData = classes.find(
    (c) => c.className === selectedClass
  );

  // WEEK DATE GENERATOR
  const getWeekDates = (start) => {
    if (!start) return [];

    const base = new Date(start);

    return days.map((_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      return d.toISOString().split("T")[0];
    });
  };

  return (
    <>
      <Navbar />

      <div className="page-layout">
        <Sidebar />

        <div className="timetable-wrapper">
          <h1>Class Timetable</h1>

          {/* CLASS SELECT */}
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="">Select Class</option>

            {classes.map((cls) => (
              <option key={cls._id} value={cls.className}>
                {cls.className}
              </option>
            ))}
          </select>

          {/* DATE PICKER */}
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{ margin: "10px 0" }}
          />

          {selectedClass && (
            <form onSubmit={handleSubmit}>
              <table className="timetable-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Date</th>
                    <th>Period 1</th>
                    <th>Period 2</th>
                    <th>Period 3</th>
                    <th>Period 4</th>
                  </tr>
                </thead>

                <tbody>
                  {days.map((day, index) => (
                    <tr key={day}>
                      <td>{day}</td>

                      {/* ✅ FIXED DATE COLUMN */}
                      <td>{getWeekDates(startDate)[index]}</td>

                      {[1, 2, 3, 4].map((period) => (
                        <td key={period}>
                          <select
                            value={
                              timetable?.[day]?.[`period${period}`] || ""
                            }
                            onChange={(e) =>
                              handleChange(
                                day,
                                `period${period}`,
                                e.target.value
                              )
                            }
                          >
                            <option value="">Free Period</option>

                            {selectedClassData?.subjects?.map((subject) => (
                              <optgroup key={subject} label={subject}>
                                {teachers
                                  .filter(
                                    (t) =>
                                      t.subject
                                        ?.trim()
                                        .toLowerCase() ===
                                      subject.trim().toLowerCase()
                                  )
                                  .map((teacher) => (
                                    <option
                                      key={teacher._id}
                                      value={`${subject} - ${teacher.name}`}
                                    >
                                      {subject} - {teacher.name}
                                    </option>
                                  ))}
                              </optgroup>
                            ))}
                          </select>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <button type="submit" className="save-btn">
                Save Timetable
              </button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

export default AddTimetable;