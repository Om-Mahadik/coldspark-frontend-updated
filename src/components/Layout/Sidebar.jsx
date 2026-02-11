import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

// Import SVGs as React components
import { ReactComponent as DashboardIcon } from "../../icons/Sidebar/Dashboard.svg";
import { ReactComponent as InboxIcon } from "../../icons/Sidebar/Inbox.svg";
import { ReactComponent as CampaignsIcon } from "../../icons/Sidebar/Campaigns.svg";
import { ReactComponent as LeadsIcon } from "../../icons/Sidebar/Leads.svg";
import { ReactComponent as EmailIcon } from "../../icons/Sidebar/EmailAccounts.svg";
import { ReactComponent as SubscriptionsIcon } from "../../icons/Sidebar/Subscriptions.svg";
import { ReactComponent as SettingsIcon } from "../../icons/Sidebar/Settings.svg";

// Import logo
import Logo from "../../imgs/logo.png"; // adjust path if necessary

const Sidebar = () => {
  const topLinks = [
    { name: "Dashboard", path: "/dashboard", icon: DashboardIcon },
    { name: "Inbox", path: "/inbox", icon: InboxIcon },
    { name: "Campaigns", path: "/campaigns", icon: CampaignsIcon },
    { name: "Leads", path: "/leads", icon: LeadsIcon },
    { name: "Email Accounts", path: "/email-accounts", icon: EmailIcon },
    { name: "Subscriptions", path: "/subscription", icon: SubscriptionsIcon }, // updated
  ];

  const bottomLink = { name: "Settings", path: "/settings", icon: SettingsIcon }; // updated

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src={Logo} alt="ColdSpark Logo" />
      </div>

      <div className="top-links">
        {topLinks.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "link-item active" : "link-item"
              }
            >
              <Icon className="link-icon" />
              <span className="link-text">{link.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="bottom-link">
        <NavLink
          to={bottomLink.path}
          className={({ isActive }) =>
            isActive ? "link-item active no-hover-move" : "link-item no-hover-move"
          }
        >
          <SettingsIcon className="link-icon" />
          <span className="link-text">{bottomLink.name}</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
