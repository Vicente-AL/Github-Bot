import axios from "axios";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// GitHub API calls
const getUserInfo = async (username) => {
  try {
    const response = await api.get(`/github/user/${username}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || "Failed to fetch user info");
  }
};

const getRepoContributors = async (owner, repo) => {
  try {
    const response = await api.get(
      `/github/repo/${owner}/${repo}/contributors`
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || "Failed to fetch contributors"
    );
  }
};

const searchUsers = async (query) => {
  try {
    const response = await api.get("/github/search/users", {
      params: { q: query },
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || "Failed to search users");
  }
};

// Email API calls
const sendBulkEmails = async (recipients, subject, message) => {
  try {
    const response = await api.post("/email/send", {
      recipients,
      subject,
      message,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || "Failed to send emails");
  }
};

const testEmailConnection = async () => {
  try {
    const response = await api.get("/email/test");
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.error || "SMTP connection test failed"
    );
  }
};

export default {
  getUserInfo,
  getRepoContributors,
  searchUsers,
  sendBulkEmails,
  testEmailConnection,
};
