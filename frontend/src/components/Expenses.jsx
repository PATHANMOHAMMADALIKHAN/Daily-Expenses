


import React, { useState, useEffect } from "react";
import { FaPlus, FaRupeeSign } from "react-icons/fa";

const Expenses = ({ user }) => {
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [success, setSuccess] = useState("");
  const [todayTotal, setTodayTotal] = useState(0);

  const getMobile = () => {
    if (user && user.mobile) return user.mobile;
    return localStorage.getItem("loggedInMobile") || null;
  };

  // RESET DAILY DATA
  const resetIfNewDay = () => {
    const mobile = getMobile();
    if (!mobile) return;

    const key = `dailyExpenses_${mobile}`;
    const saved = JSON.parse(localStorage.getItem(key)) || [];

    const today = new Date().toLocaleDateString();

    // Filter only today's data
    const todayData = saved.filter((exp) => exp.time.startsWith(today));

    // If yesterday's data exists, overwrite with today's data
    if (todayData.length !== saved.length) {
      localStorage.setItem(key, JSON.stringify(todayData));
    }
  };

  const calculateTodayTotal = () => {
    const mobile = getMobile();
    if (!mobile) {
      setTodayTotal(0);
      return;
    }

    const key = `dailyExpenses_${mobile}`;
    const saved = JSON.parse(localStorage.getItem(key)) || [];
    const today = new Date().toLocaleDateString();

    const todayExpenses = saved.filter((exp) => exp.time.startsWith(today));
    const total = todayExpenses.reduce((s, exp) => s + Number(exp.amount), 0);
    setTodayTotal(total);
  };

  useEffect(() => {
    resetIfNewDay();
    calculateTodayTotal();
  }, [user]);

  const addExpense = () => {
    const mobile = getMobile();
    if (!mobile) {
      alert("Please login to save expenses");
      return;
    }

    if (!item || !amount) {
      alert("Please enter item and amount");
      return;
    }

    const newExpense = {
      item,
      amount,
      time: new Date().toLocaleString(),
    };

    const key = `dailyExpenses_${mobile}`;
    const saved = JSON.parse(localStorage.getItem(key)) || [];
    const updated = [...saved, newExpense];
    localStorage.setItem(key, JSON.stringify(updated));

    setSuccess("Expense added ✔");
    setTimeout(() => setSuccess(""), 2000);

    setItem("");
    setAmount("");
    calculateTodayTotal();
  };

  return (
    <div className="flex flex-col max-w-lg mx-auto mt-6 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
        Add Daily Expenses 💸
      </h2>

      <select
        value={item}
        onChange={(e) => setItem(e.target.value)}
        className="w-full border px-4 py-2 rounded mb-4"
      >
        <option value="">Select Expense Category</option>
        <option value="Food">🍔 Food</option>
        <option value="Movies">🎬 Movies</option>
        <option value="Shopping">🛍 Shopping</option>
        <option value="Groceries">🛒 Groceries</option>
        <option value="Travel">🚗 Travel</option>
        <option value="Others">Others</option>
      </select>

      <div className="relative">
        <FaRupeeSign className="absolute left-3 top-3 text-gray-500" />
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border px-10 py-2 rounded mb-4"
        />
      </div>

      <button
        onClick={addExpense}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2"
      >
        <FaPlus /> Add Expense
      </button>

      {success && <p className="mt-4 text-green-600 text-center">{success}</p>}

      <div className="mt-6 p-4 bg-teal-200 rounded-lg text-center">
        <h3 className="text-lg font-semibold text-indigo-700">Today's Total</h3>
        <p className="text-2xl font-bold text-indigo-900">₹ {todayTotal}</p>
      </div>
    </div>
  );
};

export default Expenses;

