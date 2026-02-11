// client/src/components/Auth/StepName.jsx
import React from "react";

const StepName = ({ fullName, setFullName, nextStep }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        required
        className="profile-input"
      />
      <button
        type="button"
        onClick={nextStep}
        className="profile-button"
      >
        Next
      </button>
    </div>
  );
};

export default StepName;
