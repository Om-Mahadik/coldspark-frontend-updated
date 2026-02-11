import React from "react";
import "./CustomPlanCard.css";

export default function CustomPlanCard({ onUpgrade }) {
  const features = [
    "Higher campaigns limits",
    "More emails per campaign",
    "Professional email accounts",
    "Custom AI Write Models",
  ];

  return (
    <div className="custom-card-container">
      <div className="custom-card">
        {/* Top gradient section */}
        <div className="custom-card-header">
          {/* Badge */}
          <div className="custom-badge">
            <span>Enterprize</span>
          </div>

          {/* Price / label */}
          <div className="custom-price">
            <span className="price">Custom</span>
          </div>
        </div>

        {/* Features */}
        <div className="custom-features">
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
        <div className="custom-card-bottom">
          <div className="bottom-text">For Large Organizations</div>
          <button
            className="upgrade-btn"
            onClick={() => onUpgrade && onUpgrade("Custom")}
          >
            Get Customized Plan
          </button>
        </div>
      </div>
    </div>
  );
}
