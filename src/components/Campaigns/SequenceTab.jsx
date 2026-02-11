import React, { useState, useEffect } from "react";
import EmailSequence from "./EmailSequence";
import EmailDraft from "./EmailDraft";
import { getEmailsByCampaign, createEmail, updateEmail } from "../../services/emailService";

const SequenceTab = ({ campaignId, userId }) => {
  const [emails, setEmails] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState(null);

  useEffect(() => {
    const fetchEmails = async () => {
      if (!campaignId) return;
      try {
        const data = await getEmailsByCampaign(campaignId);
        setEmails(data);
      } catch (err) {
        console.error("Failed to fetch emails:", err);
      }
    };
    fetchEmails();
  }, [campaignId]);

  const handleAddNewEmail = () => {
    const newDraft = { subject: "", body: "", order: emails.length + 1, gap: 1 };
    setEmails((prev) => [...prev, newDraft]);
    setSelectedEmail(newDraft);
  };

  const handleSaveEmail = async (email) => {
    try {
      if (email._id) {
        const updated = await updateEmail(email._id, email);
        setEmails((prev) => prev.map((e) => (e._id === updated._id ? updated : e)));
        setSelectedEmail(updated);
      } else {
        console.log("Creating email payload:", { ...email, campaignId, userId });
        const newEmail = await createEmail({ ...email, campaignId, userId });
        setEmails((prev) => prev.map((e) => (e === email ? newEmail : e)));
        setSelectedEmail(newEmail);
      }
    } catch (err) {
      console.error("Error saving email:", err);
    }
  };

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={{ flex: 1 }}>
        <EmailSequence
          emails={emails}
          onSelectEmail={setSelectedEmail}
          selectedEmail={selectedEmail}
          onAddNewEmail={handleAddNewEmail}
        />
      </div>
      <div style={{ flex: 2 }}>
        <EmailDraft email={selectedEmail} onSave={handleSaveEmail} />
      </div>
    </div>
  );
};

export default SequenceTab;
