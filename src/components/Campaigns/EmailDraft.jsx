import React, { useState, useEffect } from "react";
import "./EmailDraft.css";

const EmailDraft = ({ email: selectedEmail, onSave }) => {
  const [email, setEmail] = useState(selectedEmail || { subject: "", body: "", order: 1, gap: 1 });
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    setEmail(selectedEmail || { subject: "", body: "", order: 1, gap: 1 });
    setIsDirty(false);
  }, [selectedEmail]);

  const handleChange = (e) => {
    setEmail({ ...email, [e.target.name]: e.target.value });
    setIsDirty(true);
  };

  const handleSave = () => {
    if (!isDirty) return;
    onSave(email);
    setIsDirty(false);
  };

  return (
    <div className="email-draft">
      <input type="text" name="subject" placeholder="Subject" value={email.subject} onChange={handleChange} />
      <textarea name="body" placeholder="Write your email here..." value={email.body} onChange={handleChange} />
      {isDirty && (
        <button className="save-btn" onClick={handleSave}>
          {selectedEmail?._id ? "Update Email" : "Save Email"}
        </button>
      )}
    </div>
  );
};

export default EmailDraft;
