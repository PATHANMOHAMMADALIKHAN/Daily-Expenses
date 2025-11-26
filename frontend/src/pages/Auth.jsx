
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Auth = ({ onLogin }) => {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");
    if (!name.trim()) return setError("Please enter your name");
    if (!/^\d{10}$/.test(mobile)) return setError("Enter valid 10-digit mobile number");

    const user = { name: name.trim(), mobile: mobile.trim() };

    // Save user object and helper key
    localStorage.setItem("dailyUser", JSON.stringify(user));
    localStorage.setItem("loggedInMobile", user.mobile);

    // update app state via callback
    onLogin(user);
    nav("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-50 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-5">Login / Sign Up</h2>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border px-4 py-2 rounded mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Mobile Number"
          className="w-full border px-4 py-2 rounded mb-4"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded-full hover:bg-indigo-700 transition"
        >
          Login / Sign Up
        </button>
      </div>
    </div>
  );
};

export default Auth;
