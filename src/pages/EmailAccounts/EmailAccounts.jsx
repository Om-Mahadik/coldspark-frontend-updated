import React, { useEffect, useState } from "react";
import "./EmailAccounts.css";
import GoogleIcon from "../../icons/EmailAccounts/Google.svg";
import DeleteIcon from "../../icons/EmailAccounts/Delete.svg";
import {
  fetchGmailAccounts,
  deleteGmailAccount,
} from "../../services/gmailAccountService";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const EmailAccounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setUserId(user.uid);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (userId) loadAccounts();
  }, [userId]);

  const loadAccounts = async () => {
    try {
      const data = await fetchGmailAccounts(userId);
      setAccounts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (accountId) => {
    try {
      await deleteGmailAccount(accountId);
      loadAccounts(); // Refresh after deletion
    } catch (err) {
      console.error(err);
    }
  };

  const handleConnectNew = () => {
    if (!userId) return;
    const width = 500;
    const height = 600;
    const left = window.screen.width / 2 - width / 2;
    const top = window.screen.height / 2 - height / 2;

    const popup = window.open(
      `http://localhost:5000/api/google/auth?uid=${userId}`,
      "Connect Gmail",
      `width=${width},height=${height},top=${top},left=${left}`
    );

    // Listen for message from popup
    const messageListener = (event) => {
      if (event.origin !== "http://localhost:5000") return; // Ensure secure origin
      if (event.data === "success") {
        loadAccounts(); // Refresh accounts
        popup.close();
        window.removeEventListener("message", messageListener);
      }
    };

    window.addEventListener("message", messageListener);
  };

  if (!userId) return <div className="loading">Loading...</div>;

  return (
    <div className="emailAccountsContainer">
      {/* Header with button */}
      <div className="header">
        <button className="connectBtn" onClick={handleConnectNew}>
          <img src={GoogleIcon} alt="Google" className="connectIcon" />
          Connect New Account
        </button>
      </div>

      {/* Table headers */}
      <div className="tableHeader">
        <span>Account Name</span>
        <span>Email</span>
        <span>Provider</span>
        <span>Token</span>
        <span>Expiry Date</span>
        <span></span>
      </div>

      <div className="divider"></div>

      {/* Account rows */}
      <div className="accountsList">
        {accounts.map((acc) => {
          const tokenStatus =
            new Date(acc.tokenExpiry) > new Date() ? "Live" : "Expired";

          return (
            <div className="accountRowWrapper" key={acc._id}>
              {/* Row background */}
              <div className="accountRow">
                <span>{acc.name}</span>
                <span>{acc.email}</span>
                <span>
                  <img
                    src={GoogleIcon}
                    alt="Google"
                    className="providerIcon"
                  />
                </span>
                <span
                  className={tokenStatus === "Live" ? "live" : "expired"}
                >
                  {tokenStatus}
                </span>
                <span>
                  {new Date(acc.tokenExpiry).toLocaleString("en-US", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              {/* Delete button (outside row) */}
              <div
                className="deleteIconContainer"
                onClick={() => handleDelete(acc._id)}
              >
                <img src={DeleteIcon} alt="Delete" className="deleteIcon" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EmailAccounts;
