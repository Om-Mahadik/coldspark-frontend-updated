// src/pages/SubscriptionPage.jsx
import React, { useState, useEffect } from "react";
import PricingPlans from "../../components/Subscription/PricingPlans";
import PlanDetails from "../../components/Subscription/PlanDetails";
import "./Subscription.css";

const Subscription = () => {
  const [currentPlan, setCurrentPlan] = useState("Free");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setCurrentPlan("Free");
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return <div className="subscription-loading">Loading subscription details...</div>;
  }

  return (
    <div className="subscription-container">
      {currentPlan === "Free" ? <PricingPlans /> : <PlanDetails plan={currentPlan} />}
    </div>
  );
};

export default Subscription;
