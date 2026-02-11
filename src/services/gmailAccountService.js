// services/gmailAccountService.js
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/gmail";  

export const fetchGmailAccounts = async (userId) => {
  try {
    const res = await axios.get(`${BASE_URL}/accounts/${userId}`);
    return res.data;
  } catch (err) {
    console.error("Failed to fetch Gmail accounts:", err);
    throw err;
  }
};

export const deleteGmailAccount = async (accountId) => {
  try {
    const res = await axios.delete(`${BASE_URL}/${accountId}`);
    return res.data;
  } catch (err) {
    console.error("Failed to delete Gmail account:", err);
    throw err;
  }
};