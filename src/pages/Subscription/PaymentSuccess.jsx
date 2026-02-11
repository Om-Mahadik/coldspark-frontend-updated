// src/pages/PaymentSuccess.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <h1>🎉 Payment Successful!</h1>
      <p>Thank you for subscribing to the Pro Plan.</p>
      <button onClick={() => navigate("/dashboard")}>
        Go to Dashboard
      </button>
    </div>
  );
};

export default PaymentSuccess;
