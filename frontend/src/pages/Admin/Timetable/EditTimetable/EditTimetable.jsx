import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../../../../components/Navbar/Navbar";

import Sidebar from "../../../../components/Sidebar/Sidebar";
import days from "../../../../data/days";
import { useNavigate, useParams } from "react-router-dom";
import "./EditTimetable.css";

function EditTimetable() {
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [timetable, setTimetable] = useState({});
  const [startDate, setStartDate] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchClasses();
    fetchTeachers();
    fetchTimetable();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/classes"
      );

      setClasses(res.data.classes || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/teachers"
      );

      setTeachers(res.data.teachers || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchTimetable = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5050/api/timetable/edit/${id}`
      );

      const tt = res.data.timetable;

      setSelectedClass(tt.className);
      setStartDate(tt.startDate);
      setTimetable(tt.timetable);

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
      await axios.put(
        `http://localhost:5050/api/timetable/edit/${id}`,
        {
          timetable,
        }
      );

      alert("Timetable Updated Successfully");

      navigate("/admin/view-timetable");

    } catch (err) {
      console.log(err);
      alert("Update Failed");
    }
  };

  const selectedClassData = classes.find(
    (c) => c.className === selectedClass
  );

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
          <h1>Edit Timetable</h1>

          {/* Fixed Class */}
          <input
            type="text"
            value={selectedClass}
            disabled
          />

          {/* Fixed Date */}
          <input
            type="date"
            value={startDate}
            disabled
          />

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

                    <td>
                      {getWeekDates(startDate)[index]}
                    </td>

                    {[1, 2, 3, 4].map((period) => (
                      <td key={period}>
                        <select
                          value={
                            timetable?.[day]?.[
                              `period${period}`
                            ] || ""
                          }
                          onChange={(e) =>
                            handleChange(
                              day,
                              `period${period}`,
                              e.target.value
                            )
                          }
                        >
                          <option value="">
                            Free Period
                          </option>

                          {selectedClassData?.subjects?.map(
                            (subject) => (
                              <optgroup
                                key={subject}
                                label={subject}
                              >
                                {teachers
                                  .filter(
                                    (t) =>
                                      t.subject
                                        ?.trim()
                                        .toLowerCase() ===
                                      subject
                                        .trim()
                                        .toLowerCase()
                                  )
                                  .map((teacher) => (
                                    <option
                                      key={teacher._id}
                                      value={`${subject} - ${teacher.name}`}
                                    >
                                      {subject} -{" "}
                                      {teacher.name}
                                    </option>
                                  ))}
                              </optgroup>
                            )
                          )}
                        </select>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              type="submit"
              className="save-btn"
            >
              Update Timetable
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditTimetable;