import React, { useEffect, useState } from "react";
import { fetchUserCampaigns } from "../../services/campaignService";
import { useNavigate } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { FiPlus } from "react-icons/fi";
import "./Campaigns.css";

const Campaigns = () => {
  const navigate = useNavigate();
  const auth = getAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUserId(currentUser.uid);
      fetchCampaigns(currentUser.uid);
    }
  }, [auth]);

  const fetchCampaigns = async (uid) => {
    try {
      const data = await fetchUserCampaigns(uid);
      setCampaigns(data);
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Active":
        return "status-pill green";
      case "Paused":
        return "status-pill blue";
      case "Inactive":
        return "status-pill red";
      default:
        return "status-pill grey";
    }
  };

  const handleRowClick = (campaign) => {
    console.log("UserId: ", userId);
    // Navigate to CampaignSetup and pass campaign + userId
    navigate("/campaign-setup", { state: { campaign, userId } });
  };

  return (
    <div className="campaigns-container">
      <div className="campaigns-header">
        <h2>Campaigns</h2>
        <button
          className="add-campaign-btn"
          onClick={() => navigate("/create-campaign")}
        >
          <FiPlus /> Add New
        </button>
      </div>

      <div className="campaigns-table">
        {/* Table Headers */}
        <div className="table-header">
          <span>Name</span>
          <span>Status</span>
          <span>Leads</span>
          <span>Email Sent</span>
          <span>Responses</span>
        </div>

        {/* Table Rows */}
        {campaigns.map((c) => (
          <div
            key={c._id}
            className="table-row"
            onClick={() => handleRowClick(c)}
            style={{ cursor: "pointer" }}
          >
            <span>{c.name}</span>
            <span className={getStatusClass(c.status)}>{c.status}</span>
            <span>{c.leads.length}</span>
            <span>{c.emailsSent}</span>
            <span>{c.responses}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Campaigns;
