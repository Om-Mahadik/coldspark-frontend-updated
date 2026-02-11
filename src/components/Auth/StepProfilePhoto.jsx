// client/src/components/Auth/StepProfilePhoto.jsx
import React from "react";

const StepProfilePhoto = ({ profilePic, setProfilePic, prevStep, handleSubmit, loading, error }) => {
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Profile Picture URL"
        value={profilePic}
        onChange={(e) => setProfilePic(e.target.value)}
        className="profile-input"
      />
      {error && <p className="profile-error">{error}</p>}

      <div className="flex gap-2 mt-4">
        <button type="button" onClick={prevStep} className="profile-button">
          Back
        </button>
        <button type="submit" disabled={loading} className="profile-button">
          {loading ? "Saving..." : "Finish"}
        </button>
      </div>
    </form>
  );
};

export default StepProfilePhoto;
