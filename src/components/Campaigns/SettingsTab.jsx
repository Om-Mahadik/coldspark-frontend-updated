import React, { useState, useEffect } from "react";
import { updateCampaign, deleteCampaign } from "../../services/campaignService";
import "./SettingsTab.css";

const SettingsTab = ({ campaign, onCampaignDeleted }) => {
  const [selectedEmail, setSelectedEmail] = useState("");
  const [emailLimit, setEmailLimit] = useState(50);
  const [responseAction, setResponseAction] = useState("Continue");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Load current settings from campaign prop
  useEffect(() => {
    if (!campaign) return;

    setSelectedEmail(campaign.settings?.gmailAccountId || "");
    setEmailLimit(campaign.settings?.dailyLimit || 50);
    setResponseAction(campaign.settings?.stopOnResponse ? "Stop" : "Continue");
  }, [campaign]);

  // Save Settings
  const handleSaveSettings = async () => {
    if (!campaign?._id) return;

    setSaving(true);
    try {
      await updateCampaign(campaign._id, {
        settings: {
          gmailAccountId: selectedEmail,
          dailyLimit: Number(emailLimit),
          stopOnResponse: responseAction === "Stop",
        },
      });
      alert("Settings saved ✅");
    } catch (err) {
      console.error("Failed to save settings:", err);
      alert("Failed to save settings ❌");
    } finally {
      setSaving(false);
    }
  };

  // Delete Campaign
  const handleDeleteCampaign = async () => {
    if (!campaign?._id) return;
    if (!window.confirm("Are you sure you want to delete this campaign?")) return;

    setDeleting(true);
    try {
      await deleteCampaign(campaign._id);
      alert("Campaign deleted ✅");
      if (onCampaignDeleted) onCampaignDeleted(campaign._id);
    } catch (err) {
      console.error("Failed to delete campaign:", err);
      alert("Failed to delete campaign ❌");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="settings-container">
      {/* Select Email Address */}
      <div className="settings-row">
        <div className="settings-info">
          <h3>Select Email Address</h3>
          <p>Select Email address to send emails from</p>
        </div>
        <div className="settings-action">
          <div className="select-wrapper">
            <select
              className="custom-select"
              value={selectedEmail}
              onChange={(e) => setSelectedEmail(e.target.value)}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="email1@example.com">email1@example.com</option>
              <option value="email2@example.com">email2@example.com</option>
            </select>
          </div>
        </div>
      </div>

      {/* Daily Emails Limit */}
      <div className="settings-row">
        <div className="settings-info">
          <h3>Daily Emails Limit</h3>
          <p>Max number of emails to send per day for this campaign</p>
        </div>
        <div className="settings-action">
          <input
            type="number"
            className="number-input"
            value={emailLimit}
            onChange={(e) => setEmailLimit(e.target.value)}
          />
        </div>
      </div>

      {/* Emails on Response */}
      <div className="settings-row">
        <div className="settings-info">
          <h3>Emails on Response</h3>
          <p>Emails to a lead if a response has been received</p>
        </div>
        <div className="settings-action">
          <div className="toggle-switch">
            <button
              className={`toggle-btn ${responseAction === "Stop" ? "active-stop" : ""}`}
              onClick={() => setResponseAction("Stop")}
            >
              Stop
            </button>
            <button
              className={`toggle-btn ${responseAction === "Continue" ? "active-continue" : ""}`}
              onClick={() => setResponseAction("Continue")}
            >
              Continue
            </button>
          </div>
        </div>
      </div>

      {/* Save Settings */}
      <div style={{ marginTop: "24px", textAlign: "right" }}>
        <button
          onClick={handleSaveSettings}
          disabled={saving}
          className="save-settings-btn"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {/* Delete Campaign */}
      <div className="settings-row" style={{ marginTop: "40px" }}>
        <div className="settings-info">
          <h3>Delete Campaign</h3>
          <p>All the data associated with this campaign will be deleted permanently</p>
        </div>
        <div className="settings-action">
          <button
            className="delete-campaign-btn"
            onClick={handleDeleteCampaign}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete 🗑"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsTab;
