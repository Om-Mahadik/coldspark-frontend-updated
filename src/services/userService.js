// client/src/services/userService.js
import axios from "axios";

const API_URL = process.env.REACT_APP_BACKEND_URL + "/api/users";

/**
 * Upsert a user after Firebase login/signup
 * @param {string} uid - Firebase UID
 * @param {string} email
 * @param {string} name
 * @returns user object from MongoDB
 */
export const upsertUser = async ({ uid, email, name }) => {
  const response = await axios.post(`${API_URL}/upsert`, { uid, email, name });
  return response.data;
};

/**
 * Complete user profile (username + profilePhoto)
 * @param {string} uid
 * @param {string} username
 * @param {string} profilePhoto
 */
export const completeProfile = async ({ uid, username, profilePhoto, name }) => {
  const response = await axios.post(`${API_URL}/complete-profile`, {
    uid,
    username,
    profilePhoto,
    name,
  });
  return response.data;
};


export const checkUsername = async (username) => {
  try {
    const response = await axios.get(`${API_URL}/check-username/${username}`);
    return response.data; // { available: true/false, message }
  } catch (err) {
    return { available: false, message: "Error checking username" };
  }
};


