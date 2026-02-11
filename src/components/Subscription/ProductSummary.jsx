// src/components/Subscription/ProductSummary.jsx
import React, { useState } from "react";
import "./ProductSummary.css";

const ProductSummary = ({ amount, discount, setDiscount, setAmount }) => {
  const [coupon, setCoupon] = useState("");
  const startDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  const handleApplyCoupon = () => {
    // Temporary coupon logic
    if (coupon === "SAVE500") {
      setDiscount(500);
    } else if (coupon === "PRO50") {
      setDiscount(497);
    } else {
      setDiscount(0);
      alert("Invalid coupon");
    }
  };

  return (
    <div className="product-summary">
      <h2>Pro Plan for 1 Year</h2>
      <div className="bill-details">
        <div className="bill-row">
          <span>Start Date</span>
          <span>{startDate}</span>
        </div>
        <div className="bill-row">
          <span>Duration</span>
          <span>1 Year</span>
        </div>
        <div className="bill-row">
          <span>ColdSpark Pro Plan</span>
          <span>₹{amount}</span>
        </div>
        <div className="bill-row">
          <span>Discount Applied</span>
          <span>-₹{discount}</span>
        </div>
        <div className="bill-row total">
          <span>Total</span>
          <span>₹{amount - discount}</span>
        </div>
      </div>

      {/* Coupon Section */}
      <div className="coupon-section">
        <input
          type="text"
          placeholder="Enter coupon code"
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
        />
        <button onClick={handleApplyCoupon}>Apply</button>
      </div>

      {/* Features */}
      <div className="plan-features">
        <h3>Pro Plan Features:</h3>
        <ul>
          <li>5 Campaigns</li>
          <li>Unlimited Emails</li>
          <li>Priority Support</li>
          <li>Advanced Analytics</li>
        </ul>
      </div>
    </div>
  );
};

export default ProductSummary;
