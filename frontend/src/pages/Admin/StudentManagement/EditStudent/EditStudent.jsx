import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    className: "",
    email:"",
    password:"",
    address: "",
    phone: ""
  });

  const fetchAllStudents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/students"
      );

      setStudents(res.data.student || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/classes"
      );

      setClasses(res.data.classes || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStudent = async () => {
    try {
      console.log("Api call started")
      const res = await axios.get(
        "http://localhost:5050/api/students"
      );


      console.log("api response")
      const students = res.data.students.find(
        (s) => s._id === id
      );
      console.log("found student :",students);

      if (students) {
        setFormData({
          name: students.name || "",
          rollNumber: students.rollNumber || "",
          className: students.className || "",
          email: students.email || "",
          password: students.password || "",
          address: students.address || "",
          phone: students.phone || ""
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const load = async () => {
      await fetchAllStudents();
      await fetchClasses();
      await fetchStudent();
    };

    load();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      let updated = {
        ...prev,
        [name]: value
      };

      if (name === "className") {
        const count = students.filter(
          (s) =>
            s.className === value &&
            s._id !== id
        ).length;

        updated.rollNumber = count + 1;
      }

      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5050/api/students/${id}`,
        formData
      );

      alert("Student Updated Successfully");
      navigate("/admin/students");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="form-container">
        <h1 className="form-title">
          Edit Student
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            className="form-input"
            type="text"
            name="name"
            placeholder="Student Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            className="form-input"
            type="text"
            name="rollNumber"
            value={formData.rollNumber}
            readOnly
          />

          <select
            className="form-select"
            name="className"
            value={formData.className}
            onChange={handleChange}
          >
            <option value="">
              Select Class
            </option>

            {classes.map((cls) => (
              <option
                key={cls._id}
                value={cls.className}
              >
                {cls.className}
              </option>
            ))}
          </select>
            <input
  className="form-input"
  type="email"
  name="email"
  placeholder="Email"
  value={formData.email}
  onChange={handleChange}
/>
<input
  type="text"
  name="password"
  placeholder="Password"
  value={formData.password || ""}
  onChange={handleChange}
/>
          <input
            className="form-input"
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />

          <input
            className="form-input"
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <button
            className="form-button"
            type="submit"
          >
            Update Student
          </button>
        </form>
      </div>
    </>
  );
}

export default EditStudent;