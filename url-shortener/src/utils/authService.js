import axios from "axios";

const AUTH_URL = "http://20.244.56.144/evaluation-service/auth";

export async function getToken() {
  let token = localStorage.getItem("access_token");

  // If token already exists, reuse it
  if (token) return token;

  try {
    const res = await axios.post(AUTH_URL, {
      client_id: "25510418-3f4c-488e-919b-b1d60e0e4afb",
      client_secret: "FwmKWzVENMwqaDur"
    });

    token = res.data.access_token;
    console.log("Token fetched successfully:", token);
    localStorage.setItem("access_token", token);
    return token;
  } catch (err) {
    console.error("Error fetching token:", err.message);
    throw new Error("Failed to get authorization token");
  }
}
