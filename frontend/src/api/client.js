import axios from "axios";

const API_URL = import.meta.env.PROD
  ? "https://employee-directory-peopledesk-backend.onrender.com"
  : "http://localhost:5000";

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.message ||
    "Something went wrong"
  );
};

export default api;