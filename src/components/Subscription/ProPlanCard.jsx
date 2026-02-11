import React from "react";
import "./ProPlanCard.css";

export default function ProPlanCard({ onUpgrade }) {
  const features = [
    "Up to 30 campaigns",
    "Up to 50 emails per campaign",
    "Up to 7 email accounts",
    "AI Write Enabled",
  ];

  return (
    <div className="pro-card-container">
      <div className="pro-card">
        {/* Top gradient section */}
        <div className="pro-card-header">
          {/* Pro badge */}
          <div className="pro-badge">
            <span>Pro</span>
          </div>

          {/* Price */}
          <div className="pro-price">
            <span className="price">₹2997</span>
            <span className="duration">/ Year</span>
          </div>
        </div>

        {/* Features */}
        <div className="pro-features">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-item">
              <svg
                width="1em"
                height="0.75em"
                viewBox="0 0 13 10"
                fill="none"
                className="tick-icon"
              >
                <path
                  d="M1.57812 4.90527L4.85938 8.18652L11.4219 1.15527"
                  stroke="black"
                  strokeWidth="1.875"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="feature-text">{feature}</span>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="pro-card-bottom">
          <div className="bottom-text">Perfect for Growing Teams</div>
          <button
            className="upgrade-btn"
            onClick={() => onUpgrade && onUpgrade("Pro")}
          >
            Upgrade to Pro
          </button>
        </div>
      </div>
    </div>
  );
}
