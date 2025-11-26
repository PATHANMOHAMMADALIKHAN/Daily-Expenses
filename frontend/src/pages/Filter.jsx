
import React, { useEffect, useState } from "react";
import { FaRupeeSign } from "react-icons/fa";

const Filter = ({ user }) => {
  const [allExpenses, setAllExpenses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [total, setTotal] = useState(0);
  const [category, setCategory] = useState("All");

  const getMobile = () => {
    if (user && user.mobile) return user.mobile;
    return localStorage.getItem("loggedInMobile") || null;
  };

  // AUTO DELETE YESTERDAY'S DATA
  const resetIfNewDay = () => {
    const mobile = getMobile();
    if (!mobile) return;

    const key = `dailyExpenses_${mobile}`;
    const saved = JSON.parse(localStorage.getItem(key)) || [];
    const today = new Date().toLocaleDateString();

    const todayData = saved.filter((exp) => exp.time.startsWith(today));

    if (todayData.length !== saved.length) {
      localStorage.setItem(key, JSON.stringify(todayData));
    }
  };

  useEffect(() => {
    resetIfNewDay();

    const mobile = getMobile();
    if (!mobile) {
      setFiltered([]);
      setAllExpenses([]);
      setTotal(0);
      return;
    }

    const key = `dailyExpenses_${mobile}`;
    const saved = JSON.parse(localStorage.getItem(key)) || [];
    const today = new Date().toLocaleDateString();

    const todayExpenses = saved.filter((exp) => exp.time.startsWith(today));

    setAllExpenses(todayExpenses);
    setFiltered(todayExpenses);
    calculateTotal(todayExpenses);
  }, [user]);

  const calculateTotal = (list) => {
    const sum = list.reduce((acc, exp) => acc + Number(exp.amount), 0);
    setTotal(sum);
  };

  const filterByCategory = (cat) => {
    setCategory(cat);

    if (cat === "All") {
      setFiltered(allExpenses);
      calculateTotal(allExpenses);
      return;
    }

    const filteredList = allExpenses.filter((exp) => exp.item === cat);
    setFiltered(filteredList);
    calculateTotal(filteredList);
  };

  return (
    <div className="max-w-3xl mx-auto mt-6 p-6 bg-white shadow-xl rounded-lg">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Today's Expenses Filter 🔍
      </h2>

      {!getMobile() ? (
        <p className="text-center text-red-500">Please login to view expenses.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {["All", "Food", "Movies", "Shopping", "Groceries", "Travel", "Others"].map((cat) => (
              <button
                key={cat}
                onClick={() => filterByCategory(cat)}
                className={`py-2 rounded-lg border text-sm transition ${
                  category === cat
                    ? "bg-blue-600 text-white"
                    : "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <h3 className="text-lg font-semibold text-blue-700">
              Total ({category})
            </h3>
            <p className="text-3xl font-bold text-blue-900">₹ {total}</p>
          </div>

          {filtered.length === 0 ? (
            <p className="text-gray-600 text-center mt-4">No expenses found.</p>
          ) : (
            <div className="space-y-4 mt-4">
              {filtered.map((exp, index) => (
                <div
                  key={index}
                  className="bg-white p-4 shadow-sm rounded-lg border hover:bg-blue-50"
                >
                  <p className="font-bold text-blue-700">{exp.item}</p>
                  <p className="text-blue-900 font-semibold text-xl flex items-center gap-1">
                    <FaRupeeSign /> {exp.amount}
                  </p>
                  <p className="text-gray-500 text-sm">{exp.time}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Filter;
