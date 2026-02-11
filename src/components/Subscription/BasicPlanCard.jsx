// src/components/Subscription/BasicPlanCard.jsx
import React from "react";
import "./BasicPlanCard.css";

export default function BasicPlanCard() {
  const features = [
    { text: "Only 1 campaign", available: true },
    { text: "Up to 7 emails per campaign", available: true },
    { text: "Only 1 email account", available: true },
    { text: "AI Write Disabled", available: false },
  ];

  return (
    <div className="basic-card-container">
      <div className="basic-card">
        {/* Top gradient section */}
        <div className="basic-card-header">
          {/* Badge */}
          <div className="basic-badge">
            <span>Basic</span>
          </div>

          {/* Price / label */}
          <div className="basic-price">
            <span className="price">Free</span>
            <span className="duration">/ Lifetime</span>
          </div>
        </div>

        {/* Features */}
        <div className="basic-features">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-item">
              {feature.available ? (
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
              ) : (
                <svg
                  width="0.9em"
                  height="0.9em"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="cross-icon"
                >
                  <path
                    d="M3 3L9 9M9 3L3 9"
                    stroke="red"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <span className="feature-text">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="basic-card-bottom">
          <div className="bottom-text">Best to get Started</div>
          <button className="no-btn disabled-btn" disabled>
            Current Plan
          </button>
        </div>
      </div>
    </div>
  );
}
