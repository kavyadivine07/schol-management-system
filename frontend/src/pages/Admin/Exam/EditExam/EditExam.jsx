import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import "./EditExam.css";

function EditExam() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [classes, setClasses] = useState([]);
  const [formData, setFormData] = useState({
    examName: "",
    classId: "",
    examDate: ""
  });

  useEffect(() => {
    fetchClasses();
    fetchExam();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/classes");
      setClasses(res.data.classes || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchExam = async () => {
    try {
      const res = await axios.get(`http://localhost:5050/api/exams/${id}`);
      const exam = res.data.exam;

      setFormData({
        examName: exam.examName,
        classId: exam.classId,
        examDate: exam.examDate?.split("T")[0]
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const selectedClass = classes.find(
        (cls) => cls._id === formData.classId
      );

      await axios.put(`http://localhost:5050/api/exams/${id}`, {
        ...formData,
        className: selectedClass?.className
      });

      alert("Exam Updated Successfully");
      navigate("/admin/view-exam");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="form-container">
      <h1>Edit Exam</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="examName"
          placeholder="Exam Name"
          value={formData.examName}
          onChange={handleChange}
        />

        <select
          name="classId"
          value={formData.classId}
          onChange={handleChange}
        >
          <option value="">Select Class</option>

          {classes.map((cls) => (
            <option key={cls._id} value={cls._id}>
              {cls.className}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="examDate"
          value={formData.examDate}
          onChange={handleChange}
        />

        <button type="submit">Update Exam</button>
      </form>
    </div>
  );
}

export default EditExam;