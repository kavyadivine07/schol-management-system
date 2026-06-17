import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../../../../components/Navbar/Navbar";
import Sidebar from "../../../../components/Sidebar/Sidebar";

function EditResult() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);

  const [allExams, setAllExams] = useState([]);
  const [exams, setExams] = useState([]);

  const [selectedExam, setSelectedExam] = useState("");
  const [selectedClass, setSelectedClass] = useState("");

  // ---------------- FETCH RESULT ----------------
  useEffect(() => {
    fetchResult();
    fetchExams();
  }, []);

  const fetchResult = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/results"
      );

      const found = res.data.results.find(
        (r) => r._id === id
      );

      setResult(found);

      if (found) {
        setSelectedExam(found.examId?._id);
        setSelectedClass(found.className);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- FETCH EXAMS ----------------
  const fetchExams = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/exams"
      );
      setAllExams(res.data.exams || []);
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- FILTER EXAMS BY CLASS ----------------
  useEffect(() => {
    if (selectedClass) {
      const filtered = allExams.filter(
        (e) => e.className === selectedClass
      );
      setExams(filtered);
    }
  }, [selectedClass, allExams]);

  // ---------------- MARK CHANGE ----------------
  const handleMarkChange = (index, value) => {
    const updatedMarks = [...result.marks];
    updatedMarks[index].mark = Number(value);

    setResult({
      ...result,
      marks: updatedMarks,
    });
  };

  // ---------------- DUPLICATE CHECK ----------------
  const checkDuplicate = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5050/api/results"
      );

      return res.data.results.find(
        (r) =>
          r.studentId === result.studentId &&
          r.examId?._id === selectedExam &&
          r._id !== id // ⭐ important (exclude current)
      );
    } catch (error) {
      console.log(error);
      return null;
    }
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const duplicate = await checkDuplicate();

    if (duplicate) {
      alert("⚠ Result already exists for this student & exam");
      return;
    }

    const total = result.marks.reduce(
      (sum, item) => sum + Number(item.mark),
      0
    );

    const percentage = total / result.marks.length;

    let grade = "D";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";

    try {
      await axios.put(
        `http://localhost:5050/api/results/${id}`,
        {
          ...result,
          examId: selectedExam,
          total,
          grade,
        }
      );

      alert("Result Updated");
      navigate("/admin/view-result");
    } catch (error) {
      console.log(error);
    }
  };

  // ---------------- LOADING ----------------
  if (!result) return <h2>Loading...</h2>;

  // ---------------- UI ----------------
  return (
    <>
      <Navbar />
      <Sidebar />

      <div className="result-container">
        <h1>Edit Result</h1>

        <form className="result-form" onSubmit={handleSubmit}>
        <label>Student Name</label>
          {/* STUDENT NAME */}
          <input value={result.studentName} readOnly />

          {/* CLASS */}
          <label >Class</label>
          <input value={result.className} readOnly />

          {/* EXAM DROPDOWN */}
          <div>
            <label>Exam</label>
            <select
              value={selectedExam}
              onChange={(e) =>
                setSelectedExam(e.target.value)
              }
            >
              <option value="">Select Exam</option>

              {exams.map((exam) => (
                <option key={exam._id} value={exam._id}>
                  {exam.examName}
                </option>
              ))}
            </select>
          </div>

          {/* MARKS */}
          {result.marks.map((item, index) => (
            <div key={index}>
              <label>{item.subject}</label>
              <input
                type="number"
                value={item.mark}
                onChange={(e) =>
                  handleMarkChange(index, e.target.value)
                }
              />
            </div>
          ))}

          <button type="submit">
            Update Result
          </button>
        </form>
      </div>
    </>
  );
}

export default EditResult;