// pages/Auth/SignupForm.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUpWithEmail, signInWithGoogle } from "../../firebase";
import { upsertUser } from "../../services/userService";
import "./SignupForm.css";


const SignupForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { user } = await signUpWithEmail(email, password);

      // Insert/Update user in MongoDB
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
      console.error("Signup failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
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
      console.error("Google signup failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      <h2 className="title">Sign Up</h2>
      <form onSubmit={handleEmailSignup} className="form">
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
          {loading ? "Signing up..." : "Sign Up"}
        </button>
      </form>

      <p className="divider">or</p>

      <button
        onClick={handleGoogleSignup}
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

export default SignupForm;
