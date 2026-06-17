import axios from "axios";

const BASE_URL = "http://localhost:5050/api";

export const getTeachers = async () => {
  return await axios.get(`${BASE_URL}/teachers`);
};

export const getStudents = async () => {
  return await axios.get(`${BASE_URL}/students`);
};