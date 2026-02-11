import React, { useEffect, useState } from "react";
import "./LeadsTab.css";

import {
  getLeadsByCampaign,
  deleteLead,
  addManualLead,
} from "../../services/leadService";

import CreateLeadPopup from "./CreateLeadPopup";

const LeadsTab = ({ campaign, userId }) => {
  const campaignId = campaign?._id;

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const fetchLeads = async () => {
    if (!campaignId) return;
    setLoading(true);
    const data = await getLeadsByCampaign(campaignId);
    setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, [campaignId]);

  const handleCreateLead = async (leadData) => {
    try {
      await addManualLead({
        ...leadData,
        campaignId,
        userId,
      });

      setShowPopup(false);
      fetchLeads();
    } catch (err) {
      console.error("Failed to create lead", err);
    }
  };

  const handleDelete = async (leadId) => {
    await deleteLead(leadId);
    setLeads((prev) => prev.filter((l) => l._id !== leadId));
  };

  return (
    <div className="leads-container">
      <div className="leads-header">
        <div className="header-actions">
          <button className="btn-add" onClick={() => setShowPopup(true)}>
            + Add Lead
          </button>
        </div>
      </div>

      <table className="leads-table">
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Loading leads...
              </td>
            </tr>
          ) : leads.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No leads found
              </td>
            </tr>
          ) : (
            leads.map((lead, index) => (
              <tr key={lead._id}>
                <td>{index + 1}</td>
                <td>{lead.name || "-"}</td>
                <td>{lead.email}</td>
                <td>{lead.company || "-"}</td>
                <td>
                  <button onClick={() => handleDelete(lead._id)}>🗑</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showPopup && (
        <CreateLeadPopup
          onClose={() => setShowPopup(false)}
          onSubmit={handleCreateLead}
        />
      )}
    </div>
  );
};

export default LeadsTab;
