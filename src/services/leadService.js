import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL + "/api";

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

/**
 * ➕ Add lead manually
 */
export const addManualLead = async (leadData) => {
  const response = await api.post("/leads/manual", leadData);
  return response.data;
};

/**
 * 📄 Get all leads for a campaign
 */
export const getLeadsByCampaign = async (campaignId) => {
  const response = await api.get(`/leads/campaign/${campaignId}`);
  return response.data;
};

/**
 * ❌ Delete lead
 */
export const deleteLead = async (leadId) => {
  const response = await api.delete(`/leads/${leadId}`);
  return response.data;
};

export default {
  addManualLead,
  getLeadsByCampaign,
  deleteLead,
};
