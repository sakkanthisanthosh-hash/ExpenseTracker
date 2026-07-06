import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const BudgetPlanning = ({ stats }) => {
  const [budgets, setBudgets] = useState([]);
  const [formData, setFormData] = useState({
    category: 'Food',
    amount: '',
    period: 'monthly'
  });
  const [loading, setLoading] = useState(false);

  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other', 'Total'];

  useEffect(() => {
    const fetch = async () => {
      try {
        const currentDate = new Date();
        const response = await api.get(`/budgets?month=${currentDate.getMonth() + 1}&year=${currentDate.getFullYear()}&period=monthly`);
        setBudgets(response.data);
      } catch (error) {
        console.error('Error fetching budgets:', error);
      }
    };
    fetch();
  }, []);

  const fetchBudgets = async () => {
    try {
      const currentDate = new Date();
      const response = await api.get(`/budgets?month=${currentDate.getMonth() + 1}&year=${currentDate.getFullYear()}&period=monthly`);
      setBudgets(response.data);
    } catch (error) {
      console.error('Error fetching budgets:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const currentDate = new Date();
      await api.post('/budgets', {
        ...formData,
        amount: parseFloat(formData.amount),
        month: currentDate.getMonth() + 1,
        year: currentDate.getFullYear()
      });
      setFormData({ category: 'Food', amount: '', period: 'monthly' });
      fetchBudgets();
    } catch (error) {
      console.error('Error creating budget:', error);
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/budgets/${id}`);
      fetchBudgets();
    } catch (error) {
      console.error('Error deleting budget:', error);
    }
  };

  const getCategorySpent = (category) => {
    if (category === 'Total') {
      return stats.total;
    }
    return stats.byCategory[category] || 0;
  };

  const getBudgetAmount = (category) => {
    const budget = budgets.find(b => b.category === category);
    return budget ? budget.amount : 0;
  };

  const getRemaining = (category) => {
    const budget = getBudgetAmount(category);
    const spent = getCategorySpent(category);
    return budget - spent;
  };

  const getProgressPercentage = (category) => {
    const budget = getBudgetAmount(category);
    if (budget === 0) return 0;
    const spent = getCategorySpent(category);
    return Math.min((spent / budget) * 100, 100);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Budget Planning & Limits</h2>
        <p className="text-gray-600">Set monthly budgets for each category and track your spending</p>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Set Budget</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="input-field"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount ($)</label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="input-field"
              step="0.01"
              min="0"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Period</label>
            <select
              value={formData.period}
              onChange={(e) => setFormData({ ...formData, period: e.target.value })}
              className="input-field"
            >
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={loading} className="w-full btn-primary">
              {loading ? 'Saving...' : 'Set Budget'}
            </button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const budget = getBudgetAmount(category);
          const spent = getCategorySpent(category);
          const remaining = getRemaining(category);
          const percentage = getProgressPercentage(category);
          const budgetItem = budgets.find(b => b.category === category);

          if (budget === 0) return null;

          return (
            <div key={category} className="card">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-gray-800">{category}</h3>
                {budgetItem && (
                  <button
                    onClick={() => handleDelete(budgetItem._id)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Budget:</span>
                  <span className="font-medium">${budget.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Spent:</span>
                  <span className="font-medium">${spent.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Remaining:</span>
                  <span className={`font-medium ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${remaining.toFixed(2)}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{percentage.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        percentage >= 100 ? 'bg-red-600' : percentage >= 80 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BudgetPlanning;
