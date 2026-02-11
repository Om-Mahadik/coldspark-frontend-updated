// pages/Auth/LoginForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginWithEmail, signInWithGoogle } from "../../firebase";
import { upsertUser } from "../../services/userService";
import "./LoginForm.css";

const LoginForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { user } = await loginWithEmail(email, password);

      const dbUser = await upsertUser({
        uid: user.uid,
        email: user.email,
        name: user.displayName || "",
      }).catch((err) => {
        console.error("Upsert failed:", err.response || err);
        return null;
      });
      if (!dbUser) return;

      if (!dbUser.isProfileComplete) {
        navigate("/complete-profile");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const { user } = await signInWithGoogle();

      const dbUser = await upsertUser({
        uid: user.uid,
        email: user.email,
        name: user.displayName || "",
      });

      if (!dbUser.isProfileComplete) {
        navigate("/complete-profile");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Google login failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2 className="title">Login</h2>
      <form onSubmit={handleEmailLogin} className="form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="input"
        />
        <button type="submit" disabled={loading} className="btn primary">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="divider">or</p>

      <button
        onClick={handleGoogleLogin}
        disabled={loading}
        className="btn google"
      >
        <img
          src="https://www.svgrepo.com/show/475656/google-color.svg"
          alt="Google"
          className="google-icon"
        />
        Continue with Google
      </button>
    </div>
  );
};

export default LoginForm;
