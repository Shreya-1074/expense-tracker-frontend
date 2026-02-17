import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function Dashboard() {
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [budget, setBudget] = useState(null);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const summaryRes = await API.get("/expenses/summary/monthly");
      const budgetRes = await API.get("/budget/current");
      const expenseRes = await API.get("/expenses");

      setSummary(summaryRes.data);
      setBudget(budgetRes.data);
      setExpenses(expenseRes.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await API.delete(`/expenses/${id}`);
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // 🔥 Convert categoryBreakdown to chart data
  const chartData =
    summary?.categoryBreakdown
      ? Object.entries(summary.categoryBreakdown).map(
          ([key, value]) => ({
            category: key,
            amount: value
          })
        )
      : [];

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Top Bar */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500 text-sm mb-2">Total Spent</h3>
          <p className="text-2xl font-bold text-blue-600">
            ₹{summary?.totalSpent || 0}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500 text-sm mb-2">Budget</h3>
          <p className="text-2xl font-bold text-green-600">
            ₹{budget?.budget || 0}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500 text-sm mb-2">Remaining</h3>
          <p className="text-2xl font-bold text-purple-600">
            ₹{budget?.remaining || 0}
          </p>
        </div>

      </div>

      {/* 🔥 Category Breakdown Chart */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">
            Category Breakdown
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mb-8 flex gap-4">
        <button
          onClick={() => navigate("/add-expense")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Add Expense
        </button>

        <button
          onClick={() => navigate("/budget")}
          className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
        >
          Manage Budget
        </button>
      </div>

      {/* Expense Table */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Expenses</h2>

        {expenses.length === 0 ? (
          <p className="text-gray-500">No expenses found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="p-3">Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((expense) => (
                  <tr key={expense._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{expense.title}</td>
                    <td className="p-3 capitalize">{expense.category}</td>
                    <td className="p-3">
                      {new Date(expense.date).toLocaleDateString()}
                    </td>
                    <td className="p-3 font-medium text-blue-600">
                      ₹{expense.amount}
                    </td>
                    <td className="p-3 flex gap-2">
                      <button
                        onClick={() => navigate(`/edit-expense/${expense._id}`)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteExpense(expense._id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default Dashboard;
