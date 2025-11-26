
import React, { useEffect, useState } from "react";

const About = ({ user }) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("dailyUser")) || null;
    if (user) {
      setName(user.name || "");
      setMobile(user.mobile || "");
    } else if (stored) {
      setName(stored.name || "");
      setMobile(stored.mobile || "");
    } else {
      setName("");
      setMobile("");
    }
  }, [user]);

  return (
    <div className="w-full min-h-screen bg-gray-100 flex justify-center py-10 px-5">
      <div className="max-w-5xl w-full bg-white shadow-lg rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <img src="https://via.placeholder.com/250" alt="Profile" className="w-60 h-60 object-cover rounded-xl shadow-md" />

          <div>
            <h2 className="text-3xl font-bold text-gray-800">{name || "User Name"}</h2>
            <p className="text-lg text-gray-600 mt-2">📞 {mobile || "Mobile Number"}</p>

            <p className="mt-4 text-gray-700 leading-relaxed">
              This Daily Expenses Manager helps you track and control spending.
              Add daily expenses, monitor through graphs, and understand your
              spending pattern to save more money wisely.
            </p>
          </div>
        </div>

        {/* SAVING CARDS */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          <div className="bg-blue-100 p-5 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-blue-700">Track Every Expense</h3>
            <p className="text-gray-700 mt-2">Record even small spends to identify unnecessary expenses.</p>
          </div>

          <div className="bg-green-100 p-5 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-green-700">Set Monthly Limits</h3>
            <p className="text-gray-700 mt-2">Create budgets for food, travel, shopping, and follow them.</p>
          </div>

          <div className="bg-yellow-100 p-5 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-yellow-700">Cut Unnecessary Spending</h3>
            <p className="text-gray-700 mt-2">Reduce small frequent spends — they add up quickly.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
