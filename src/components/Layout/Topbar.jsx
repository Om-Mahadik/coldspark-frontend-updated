import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../firebase/auth";
import { ReactComponent as NotificationIcon } from "../../icons/Topbar/Notification.svg";
import { ReactComponent as ChargeIcon } from "../../icons/Topbar/Charge.svg"; // optional, if you want
import "./Topbar.css";


//Temporary for Firebase ID
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useRef, useEffect } from "react";
// Temporary

const Topbar = () => {


// Temporary for Firebase Id

const auth = getAuth();
const btn = document.getElementById("getUidBtn");

if (btn) {
  btn.addEventListener("click", () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("Firebase UID:", user.uid);
      } else {
        console.log("User not logged in");
      }
    });
  });
}
// ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^


  const location = useLocation();
  const navigate = useNavigate();
  const pageName = location.pathname.split("/").slice(-1)[0] || "Dashboard";

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/auth"); 
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  

  return (
    <div className="topbar">
      <h1 className="page-title">{pageName}</h1>

      <div className="topbar-right">
        <div className="upgrade-pill">
          <ChargeIcon className="pill-icon" />
          <span className="pill-text">Upgrade</span>
        </div>


        <div className="profile-pill">
          <span className="username">Om Mahadik</span>
          <span className="dropdown-arrow">▼</span>
        </div>


        <div className="notification-circle">
          <NotificationIcon className="notification-icon" />
        </div>

        <button 
  onClick={handleLogout} 
  style={{marginLeft:"10px",padding:"4px 8px",background:"red",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer"}}
>
  Logout
</button>


<button id="getUidBtn">Get Firebase UID</button>




      </div>
    </div>
  );
};

export default Topbar;
