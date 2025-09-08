import axios from "axios";
import { getToken } from "./authService";

/**
 * Sends logs to the evaluation server with authentication.
 *
 * @param {string} stack - Application layer ("frontend" or "backend").
 * @param {string} level - Severity of the log ("debug", "info", "warn", "error", "fatal").
 * @param {string} pkg   - Module name (for frontend, use "api").
 * @param {string} message - Descriptive log message.
 */
export default async function logEvent(stack, level, pkg, message) {
  const payload = {
    stack,
    level,
    package: pkg,
    message,
    timestamp: new Date().toISOString(),
  };

  try {
    const token = await getToken();
    console.log("Using token for logEvent:", token);

    const response = await axios.post(
      "http://20.244.56.144/evaluation-service/logs",
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.status === 200) {
      console.log("Log sent successfully:", payload);
    }
  } catch (error) {
    console.error("Failed to send log:", error.message);
  }
}
