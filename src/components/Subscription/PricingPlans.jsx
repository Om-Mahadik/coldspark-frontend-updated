// src/components/Subscription/PricingPlans.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./PricingPlans.css";

import BasicPlanCard from "./BasicPlanCard";
import ProPlanCard from "./ProPlanCard";
import CustomPlanCard from "./CustomPlanCard";

const PricingPlans = () => {
  const navigate = useNavigate();

  const handleUpgrade = (plan) => {
    if (plan === "Custom") {
      alert("Please contact support for a custom plan.");
      return;
    }
    navigate(`/checkout?plan=${plan}`);
  };

  return (
    <div className="pricing-container">
      <h1 className="pricing-title">Pricing Plans</h1>
      <h3 className="pricing-subtitle">Choose right plans for you needs</h3>
      <div className="pricing-grid">
        <BasicPlanCard onUpgrade={handleUpgrade} />
        <ProPlanCard onUpgrade={handleUpgrade} />
        <CustomPlanCard onUpgrade={handleUpgrade} />
      </div>
    </div>
  );
};

export default PricingPlans;
