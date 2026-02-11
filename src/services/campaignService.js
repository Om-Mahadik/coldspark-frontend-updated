// src/services/campaignService.js
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/campaigns";

/* ================= READ ================= */

// Get all campaigns for a user
export const fetchUserCampaigns = async (userId) => {
  try {
    const res = await axios.get(`${BASE_URL}/user/${userId}`);
    return res.data;
  } catch (err) {
    console.error("Failed to fetch campaigns:", err);
    throw err;
  }
};

// Get single campaign by ID
export const fetchCampaignById = async (campaignId) => {
  try {
    const res = await axios.get(`${BASE_URL}/${campaignId}`);
    return res.data;
  } catch (err) {
    console.error("Failed to fetch campaign:", err);
    throw err;
  }
};

/* ================= CREATE ================= */

// Create a new campaign
export const createCampaign = async (userId, name) => {
  try {
    const res = await axios.post(BASE_URL, { userId, name });
    return res.data;
  } catch (err) {
    console.error("Failed to create campaign:", err);
    throw err;
  }
};

/* ================= UPDATE ================= */

// Update campaign (name, settings, schedule, etc.)
export const updateCampaign = async (campaignId, updateData) => {
  try {
    const res = await axios.put(
      `${BASE_URL}/${campaignId}`,
      updateData
    );
    return res.data;
  } catch (err) {
    console.error("Failed to update campaign:", err);
    throw err;
  }
};

// Update campaign status (Active / Paused / Inactive)
export const updateCampaignStatus = async (campaignId, status) => {
  try {
    const res = await axios.patch(
      `${BASE_URL}/${campaignId}/status`,
      { status }
    );
    return res.data;
  } catch (err) {
    console.error("Failed to update campaign status:", err);
    throw err;
  }
};

/* ================= DELETE ================= */

// Delete campaign
export const deleteCampaign = async (campaignId) => {
  try {
    const res = await axios.delete(`${BASE_URL}/${campaignId}`);
    return res.data;
  } catch (err) {
    console.error("Failed to delete campaign:", err);
    throw err;
  }
};
