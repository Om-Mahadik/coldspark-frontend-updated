import React from "react";
import "./EmailSequence.css";

const EmailSequence = ({ emails = [], onSelectEmail, selectedEmail, onAddNewEmail }) => {
  return (
    <div className="email-sequence">
      <button className="add-email-btn" onClick={onAddNewEmail}>
        + Add New Email
      </button>

      {emails.length > 0 ? (
        <ul>
          {emails.map((email, index) => (
            <li
              key={email._id || index}
              className={`email-item ${selectedEmail === email || selectedEmail?._id === email._id ? "selected" : ""}`}
              onClick={() => onSelectEmail(email)}
            >
              <strong>{email.subject || "Untitled Email"}</strong>
              <p>{email.body || "No content yet"}</p>
              <small>
                Order: {email.order} | Gap: {email.gap} days
              </small>
            </li>
          ))}
        </ul>
      ) : (
        <p>No emails found for this campaign.</p>
      )}
    </div>
  );
};

export default EmailSequence;
