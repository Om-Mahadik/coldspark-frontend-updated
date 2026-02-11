import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateCampaign.css";
import { createCampaign } from "../../services/campaignService";
import { getAuth } from "firebase/auth";

const CreateCampaign = () => {
  const navigate = useNavigate();
  const auth = getAuth();

  const [campaignName, setCampaignName] = useState("");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(null);

  // Fetch userId from Firebase Auth
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUserId(currentUser.uid);
    } else {
      console.error("No authenticated user found");
    }
  }, [auth]);

  const handleContinue = async () => {
    if (!campaignName.trim()) {
      alert("Please enter a campaign name");
      return;
    }

    if (!userId) {
      alert("User not logged in. Please log in to continue.");
      return;
    }

    try {
      setLoading(true);

      const newCampaign = await createCampaign(userId, campaignName);

      navigate("/campaign-setup", { state: { campaign: newCampaign } });
    } catch (err) {
      console.error("Error creating campaign:", err);
      alert("Failed to create campaign. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/campaigns");
  };

  return (
    <div className="create-campaign-container">
      <div className="create-campaign-box">
        <h2>Give your new campaign a name</h2>
        <input
          type="text"
          placeholder="Campaign Name"
          value={campaignName}
          onChange={(e) => setCampaignName(e.target.value)}
          className="campaign-name-input"
        />

        <div className="buttons-container">
          <button
            className="continue-btn"
            onClick={handleContinue}
            disabled={loading}
          >
            {loading ? "Creating..." : "Continue"}
          </button>
          <button className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaign;
