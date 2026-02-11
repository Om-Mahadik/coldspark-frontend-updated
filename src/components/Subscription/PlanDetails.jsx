// src/components/PlanDetails.jsx
import React from "react";
import "./PlanDetails.css";

const PlanDetails = ({ plan }) => {
  return (
    <div className="plan-details-card">
      <h1 className="plan-details-title">Your Current Plan</h1>
      <p className="plan-details-name">{plan}</p>
      <p className="plan-details-msg">
        Thank you for being our valued subscriber 🎉
      </p>
    </div>
  );
};

export default PlanDetails;
