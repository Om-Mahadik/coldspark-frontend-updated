// pages/Auth/AuthPage.jsx
import React, { useState } from "react";
import LoginForm from "../../components/Auth/LoginForm";
import SignupForm from "../../components/Auth/SignupForm";

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      {isSignup ? <SignupForm /> : <LoginForm />}
      <p className="absolute bottom-10 text-center w-full">
        {isSignup ? "Already have an account?" : "New here?"}{" "}
        <span
          className="text-blue-500 cursor-pointer"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? "Login" : "Sign Up"}
        </span>
      </p>
    </div>
  );
};

export default AuthPage;
