
import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { FaPlus, FaRupeeSign } from "react-icons/fa";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Graph = () => {
  const [todayExpenses, setTodayExpenses] = useState([]);
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);
  const [avg, setAvg] = useState(0);

  // Add form states
  const [item, setItem] = useState("");
  const [amount, setAmount] = useState("");
  const [success, setSuccess] = useState("");

  const getMobile = () => {
    return localStorage.getItem("loggedInMobile") || null;
  };

  const loadData = () => {
    const mobile = getMobile();
    if (!mobile) return;

    const key = `dailyExpenses_${mobile}`;
    const saved = JSON.parse(localStorage.getItem(key)) || [];
    const today = new Date().toLocaleDateString();

    const todayList = saved.filter((exp) => exp.time.startsWith(today));

    setTodayExpenses(todayList);

    const totalSum = todayList.reduce((acc, v) => acc + Number(v.amount), 0);
    setTotal(totalSum);

    setCount(todayList.length);
    setAvg(todayList.length > 0 ? (totalSum / todayList.length).toFixed(2) : 0);
  };

  useEffect(() => {
    loadData();

    const listener = () => loadData();
    window.addEventListener("storage", listener);

    return () => window.removeEventListener("storage", listener);
  }, []);

  // ADD EXPENSE FUNCTION
  const addExpense = () => {
    const mobile = getMobile();
    if (!mobile) {
      alert("Please login first");
      return;
    }
    if (!item || !amount) {
      alert("Enter item & amount");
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

    setSuccess("Expense Added ✔");
    setTimeout(() => setSuccess(""), 2000);

    setItem("");
    setAmount("");

    loadData(); // refresh UI
  };

  // CATEGORY GROUPING FOR PIE CHART
  const categoryTotals = {};
  todayExpenses.forEach((exp) => {
    categoryTotals[exp.item] =
      (categoryTotals[exp.item] || 0) + Number(exp.amount);
  });

  const chartData = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#4F46E5",
          "#EC4899",
          "#10B981",
          "#F59E0B",
          "#06B6D4",
          "#8B5CF6",
          "#EF4444",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-4 md:p-8 ">
      <h1 className="text-3xl font-bold text-indigo-700 text-center">
        Expense Overview 📊
      </h1>

      {/* === TOP 3 STATS === */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 ">
        <div className="bg-D1F0E7 shadow-md p-6 rounded-xl text-center">
          <h3 className="text-gray-500 text-sm">Total Expenses (Today)</h3>
          <p className="text-indigo-600 text-3xl font-bold">₹ {total}</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-xl text-center">
          <h3 className="text-gray-500 text-sm">Total No. of Expenses</h3>
          <p className="text-indigo-600 text-3xl font-bold">{count}</p>
        </div>

        <div className="bg-white shadow-md p-6 rounded-xl text-center">
          <h3 className="text-gray-500 text-sm">Average Expense Today</h3>
          <p className="text-indigo-600 text-3xl font-bold">₹ {avg}</p>
        </div>
      </div>

      {/* === MAIN GRID === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
        
        {/* PIE CHART */}
        <div className="col-span-2 bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Today's Expenses Chart
          </h2>

          {todayExpenses.length === 0 ? (
            <p className="text-gray-600 text-center mt-10">
              No expenses added today.
            </p>
          ) : (
            <div className="flex justify-center">
  <Pie data={chartData} width={250} height={250} />
</div>

          )}

          {/* Labels */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
            {Object.keys(categoryTotals).map((cat, index) => (
              <div key={index} className="flex items-center gap-2">
                <span
                  className="w-4 h-4 rounded"
                  style={{
                    backgroundColor:
                      chartData.datasets[0].backgroundColor[index],
                  }}
                ></span>
                <span>{cat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ADD EXPENSE SECTION */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
            Add Today’s Expense 💸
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

          {success && (
            <p className="mt-4 text-green-600 text-center">{success}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Graph;
