import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AuthPage from "./pages/Auth/AuthPage";
import CompleteProfile from "./pages/Auth/CompleteProfile";
import Layout from "./pages/Layout/Layout";
import { auth } from "./firebase/config"; // Firebase auth
import { onAuthStateChanged } from "firebase/auth";

import EmailAccounts from "./pages/EmailAccounts/EmailAccounts";
import Subscription from "./pages/Subscription/Subscription";
import Checkout from "./pages/Subscription/Checkout";
import PaymentSuccess from "./pages/Subscription/PaymentSuccess";
import Campaigns from "./pages/Campaigns/Campaigns";
import CreateCampaign from "./pages/Campaigns/CreateCampaign";
import CampaignSetup from "./pages/Campaigns/CampaignSetup";

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Auth Page */}
        <Route path="/auth" element={!user ? <AuthPage /> : <Navigate to="/dashboard" />} />

        {/* Complete Profile Page */}
        <Route
          path="/complete-profile"
          element={user ? <CompleteProfile /> : <Navigate to="/auth" />}
        />

        {/* Protected Routes inside Layout */}
        <Route
          path="/"
          element={user ? <Layout /> : <Navigate to="/auth" />}
        >
          {/* Dashboard */}
          <Route path="dashboard" element={<div>Dashboard Content</div>} />

          {/* Campaingns Page */}
          <Route path="campaigns" element={<Campaigns />} />

          {/* Create Campaingn Page */}
          <Route path="create-campaign" element={<CreateCampaign />} />

          {/* Create Campaingn Page */}
          <Route path="campaign-setup" element={<CampaignSetup />} /> 

          {/* Email Accounts Page */}
          <Route path="email-accounts" element={<EmailAccounts />} />  {/* <-- NEW */}
          
          {/* Subscription Page */}
          <Route path="subscription" element={<Subscription />} />

          {/* Checkout Page */}
          <Route path="checkout" element={<Checkout />} />

          {/* Payment Success Page */}
          <Route path="/payment-success" element={<PaymentSuccess />} />
          
        </Route>

        {/* Default route */}
        <Route path="*" element={<Navigate to="/auth" />} />
      </Routes>
    </Router>
  );
};

export default App;
