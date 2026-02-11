import React, { useState, useEffect, useRef } from "react";
import { checkUsername } from "../../services/userService";

const StepUsername = ({ username, setUsername, nextStep, prevStep }) => {
  const [error, setError] = useState("");
  const [available, setAvailable] = useState(null);
  const [checking, setChecking] = useState(false);
  const debounceRef = useRef(null);

  const validateLocal = (value) => {
    if (!value) return "Username is required";
    if (/\s/.test(value)) return "Spaces are not allowed";
    if (!/^[a-z0-9_]+$/.test(value))
      return "Only lowercase letters, numbers, and underscores allowed";
    if (/^[0-9]/.test(value)) return "Username cannot start with a number";
    if (value.length < 3) return "Username must be at least 3 characters";
    return "";
  };

  useEffect(() => {
    const localError = validateLocal(username);
    if (localError) {
      setError(localError);
      setAvailable(false);
      return;
    }

    // clear previous timeout
    if (debounceRef.current) clearTimeout(debounceRef.current);

    // debounce backend call
    debounceRef.current = setTimeout(async () => {
      setChecking(true);
      try {
        const result = await checkUsername(username);
        setAvailable(result.available);
        setError(result.available ? "" : result.message);
      } catch (err) {
        setAvailable(false);
        setError("Error checking username");
      } finally {
        setChecking(false);
      }
    }, 500);

    return () => clearTimeout(debounceRef.current);
  }, [username]);

  return (
    <div>
      <input
        type="text"
        placeholder="Choose a unique username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        className="profile-input"
      />

      {checking && <p className="profile-info">Checking availability...</p>}
      {!checking && error && (
        <p className={`profile-error ${available ? "text-green-500" : "text-red-500"}`}>
          {error}
        </p>
      )}

      <div className="flex gap-2 mt-4">
        <button type="button" onClick={prevStep} className="profile-button">
          Back
        </button>
        <button
          type="button"
          onClick={nextStep}
          className="profile-button"
          disabled={!available || checking}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StepUsername;
