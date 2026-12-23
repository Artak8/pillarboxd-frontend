import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// Retrieves the CSRF token stored in the browser's cookies.
function getCsrfToken() {
  const match = document.cookie.match(/(^|;\s*)XSRF-TOKEN=([^;]*)/);
  return match ? decodeURIComponent(match[2]) : "";
}

export async function login(username, password) {
  try {
    // Initialize the session and obtain the CSRF cookie.
    await axios.get(`${BACKEND_URL}/ping`, {
      withCredentials: true,
    });

    // Prepare login credentials in form-urlencoded format.
    const formData = new URLSearchParams();
    formData.append("username", username);
    formData.append("password", password);

    // Send login request with the CSRF token and session cookies.
    const response = await axios.post(
      `${BACKEND_URL}/login`,
      formData,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-XSRF-TOKEN": getCsrfToken(),
        },
        withCredentials: true,
      }
    );

    return response.data;
  } catch (err) {
    // Return the backend error message when a response is available.
    if (err.response) {
      throw new Error(
        typeof err.response.data === "string"
          ? err.response.data
          : JSON.stringify(err.response.data), { cause: err }
      );
    }

    // Handle errors that occur without a server response.
    throw new Error(err.message, { cause: err });
  }
}