import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";


function AddExam() {
  const [classes, setClasses] = useState([]);

  const [formData, setFormData] = useState({
    examName: "",
    classId: "",
    className: "",
    examDate: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5050/api/classes");
      setClasses(res.data.classes || []);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const selectedClass = classes.find(
        (cls) => cls._id === formData.classId
      );

      const examData = {
        ...formData,
        className: selectedClass?.className,
      };

      await axios.post("http://localhost:5050/api/exams", examData);

      alert("Exam Added Successfully");

      setFormData({
        examName: "",
        classId: "",
        className: "",
        examDate: "",
      });

      navigate("/admin/view-exam");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="form-container">
        <h1>Add Exam</h1>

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

          <button type="submit">Add Exam</button>
        </form>
      </div>
    </>
  );
}

export default AddExam;