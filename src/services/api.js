// client/src/services/api.js

const BASE_URL = process.env.REACT_APP_BACKEND_URL;

/**
 * Verify Firebase ID token with backend and get/create user
 */
export const verifyToken = async (idToken) => {
  const res = await fetch(`${BASE_URL}/auth/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });
  if (!res.ok) throw new Error("Failed to verify token");
  return res.json(); // returns user from DB
};
