import axios from "axios";

const API_BASE_URL = "http://localhost:8080";

export const testBackendConnection = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/test`);
    return response.data;
  } catch (error) {
    console.error("Backend connection failed:", error);
    return "Backend connection failed";
  }
};
