// client/src/pages/Auth/CompleteProfile.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { completeProfile } from "../../services/userService";
import StepName from "../../components/Auth/StepName";
import StepUsername from "../../components/Auth/StepUsername";
import StepProfilePhoto from "../../components/Auth/StepProfilePhoto";
import { getAuth } from "firebase/auth";
import "./CompleteProfile.css";

const CompleteProfile = () => {
  const navigate = useNavigate();
  const auth = getAuth();
  const user = auth.currentUser;

  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState(user?.displayName || "");
  const [username, setUsername] = useState("");
  const [profilePic, setProfilePic] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError("No authenticated user found.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const dbUser = await completeProfile({
        uid: user.uid,
        username,
        profilePhoto: profilePic,
        name: fullName,
      });

      if (dbUser) {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Profile update failed:", err);
      setError("Something went wrong. Try another username.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <h2 className="profile-title">Complete Your Profile</h2>

      {step === 1 && (
        <StepName fullName={fullName} setFullName={setFullName} nextStep={nextStep} />
      )}
      {step === 2 && (
        <StepUsername
          username={username}
          setUsername={setUsername}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}
      {step === 3 && (
        <StepProfilePhoto
          profilePic={profilePic}
          setProfilePic={setProfilePic}
          prevStep={prevStep}
          handleSubmit={handleSubmit}
          loading={loading}
          error={error}
        />
      )}
    </div>
  );
};

export default CompleteProfile;
