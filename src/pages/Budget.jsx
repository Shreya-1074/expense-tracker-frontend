import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Budget() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");
  const [currentBudget, setCurrentBudget] = useState(null);

  useEffect(() => {
    fetchCurrentBudget();
  }, []);

  const fetchCurrentBudget = async () => {
    try {
      const res = await API.get("/budget/current");
      setCurrentBudget(res.data);
      setAmount(res.data.budget || "");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/budget", {
        amount: Number(amount)
      });

      navigate("/dashboard");
    } catch (error) {
      alert("Error updating budget");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-lg">

        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Manage Budget
        </h2>

        <p className="text-center text-gray-500 mb-6 text-sm">
          Set your monthly spending limit
        </p>

        {currentBudget && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">Current Budget</p>
            <p className="text-xl font-bold text-blue-600">
              ₹{currentBudget.budget}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="number"
            placeholder="Enter budget amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-3 rounded-lg font-medium hover:bg-green-700 transition duration-200"
          >
            Save Budget
          </button>

        </form>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full mt-4 text-gray-600 hover:text-gray-800 text-sm"
        >
          ← Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default Budget;
