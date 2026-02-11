// src/services/emailService.js
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/emails"; // adjust if needed



// Get all emails for a specific campaign
export const getEmailsByCampaign = async (campaignId) => {
  try {
    const response = await axios.get(`${BASE_URL}/${campaignId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching emails:", error);
    throw error.response?.data || error;
  }
};



// Create a new email
export const createEmail = async (emailData) => {
  try {
    const res = await axios.post(BASE_URL, emailData);
    return res.data;
  } catch (err) {
    console.error("Error creating email:", err.response?.data || err.message);
    throw err;
  }
};



// Update an existing email
export const updateEmail = async (id, emailData) => {
  try {
    const res = await axios.put(`${BASE_URL}/${id}`, emailData);
    return res.data;
  } catch (err) {
    console.error("Error updating email:", err.response?.data || err.message);
    throw err;
  }
};