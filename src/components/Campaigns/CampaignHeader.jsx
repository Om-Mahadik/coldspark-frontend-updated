import React from "react";

const CampaignHeader = ({ campaign }) => {
  return (
    <div style={{ padding: "20px", borderBottom: "1px solid #ccc" }}>
      <h1>{campaign?.name || "Untitled Campaign"}</h1>
      <p>Status: {campaign?.status || "Unknown"}</p>
      <p>Leads: {campaign?.leads?.length || 0}</p>
      <p>Email Sent: {campaign?.emailsSent || 0}</p>
      <p>Responses: {campaign?.responses || 0}</p>
    </div>
  );
};

export default CampaignHeader;
