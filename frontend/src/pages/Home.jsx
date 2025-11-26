import React from "react";
import Slider from "../components/Slider";
import Expenses from "../components/Expenses";

const Home = ({ user }) => {
  return (
    <div className="max-w-7xl mx-auto px-4  border border-gray-200 shadow-lg rounded-xl p-6">
      {!user ? (
        <div className="text-center text-red-500 my-10">
          🚨 Please login to save your daily expenses and track your spending habits!
        </div>
      ) : (
        <div className="text-center my-10 ">
          <h1 className="text-4xl font-bold text-indigo-700 mb-2">
            Welcome, {user.name}!
          </h1>
          <p className="text-lg text-gray-600 mb-4">
            Track your expenses, manage your budget, and achieve your financial goals effortlessly.
          </p>
          <p className="text-indigo-600 font-semibold">
            💡 Tip: Add your expenses daily to get a clear view of your spending!
          </p>
        </div>
      )}

      <Slider />

      <Expenses user={user} />
    </div>
  );
};

export default Home;
