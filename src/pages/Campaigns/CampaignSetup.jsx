import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import CampaignHeader from "../../components/Campaigns/CampaignHeader";
import SequenceTab from "../../components/Campaigns/SequenceTab";
import AnalyticsTab from "../../components/Campaigns/AnalyticsTab";
import LeadsTab from "../../components/Campaigns/LeadsTab";
import ScheduleTab from "../../components/Campaigns/ScheduleTab";
import SettingsTab from "../../components/Campaigns/SettingsTab";

const CampaignSetup = () => {
  const [activeTab, setActiveTab] = useState("Analytics");

  // Get campaign and userId from router state
  const location = useLocation();
  const { campaign, userId } = location.state || {};

  const renderTab = () => {
    switch (activeTab) {
      case "Analytics":
        return <AnalyticsTab campaign={campaign} userId={userId} />;
      case "Sequence":
        return (
          <SequenceTab
            campaignId={campaign?._id}
            userId={userId}
          />
        );
      case "Leads":
        return <LeadsTab campaign={campaign} userId={userId} />;
      case "Schedule":
        return <ScheduleTab campaign={campaign} userId={userId} />;
      case "Settings":
        return <SettingsTab campaign={campaign} userId={userId} />;
      default:
        return <AnalyticsTab campaign={campaign} userId={userId} />;
    }
  };

  return (
    <div>
      {/* Dynamic CampaignHeader */}
      <CampaignHeader campaign={campaign} />

      {/* Tab Line */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          borderBottom: "1px solid #ddd",
          padding: "10px",
        }}
      >
        {["Analytics", "Sequence", "Leads", "Schedule", "Settings"].map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              cursor: "pointer",
              padding: "8px 16px",
              background: activeTab === tab ? "#f0f0f0" : "#fafafa",
              borderRadius: "6px",
            }}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ padding: "20px" }}>{renderTab()}</div>
    </div>
  );
};

export default CampaignSetup;
