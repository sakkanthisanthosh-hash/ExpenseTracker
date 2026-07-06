import React, { useState, useEffect } from 'react';
import Header from '../Components/Header';
import ExpenseList from '../Components/ExpenseList';
import ExpenseForm from '../Components/ExpenseForm';
import BudgetPlanning from '../Components/BudgetPlanning';
import ExpenseAnalytics from '../Components/ExpenseAnalytics';
import ExpenseHistory from '../Components/ExpenseHistory';
import ExpenseReports from '../Components/ExpenseReports';
import ExpenseExport from '../Components/ExpenseExport';
import api from '../utils/api';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState({ total: 0, byCategory: {}, count: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchExp = async () => {
      try {
        const response = await api.get('/expenses');
        setExpenses(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching expenses:', error);
        setLoading(false);
      }
    };
    const fetchStat = async () => {
      try {
        const currentDate = new Date();
        const response = await api.get(`/expenses/stats?month=${currentDate.getMonth() + 1}&year=${currentDate.getFullYear()}`);
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchExp();
    fetchStat();
  }, []);

  const fetchStats = async () => {
    try {
      const currentDate = new Date();
      const response = await api.get(`/expenses/stats?month=${currentDate.getMonth() + 1}&year=${currentDate.getFullYear()}`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleAddExpense = async (expenseData) => {
    try {
      const response = await api.post('/expenses', expenseData);
      setExpenses([response.data, ...expenses]);
      fetchStats();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to add expense' };
    }
  };

  const handleUpdateExpense = async (id, expenseData) => {
    try {
      const response = await api.put(`/expenses/${id}`, expenseData);
      setExpenses(expenses.map(exp => exp._id === id ? response.data : exp));
      fetchStats();
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Failed to update expense' };
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      setExpenses(expenses.filter(exp => exp._id !== id));
      fetchStats();
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'todo', label: '✅ Todo List' },
    { id: 'budget', label: '💰 Budget Planning' },
    { id: 'analytics', label: '📈 Analytics' },
    { id: 'history', label: '📜 History & Filters' },
    { id: 'reports', label: '📄 Reports' },
    { id: 'export', label: '💾 Export' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <h3 className="text-sm font-medium opacity-90">Total Expenses</h3>
            <p className="text-3xl font-bold mt-2">${stats.total.toFixed(2)}</p>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <h3 className="text-sm font-medium opacity-90">Total Transactions</h3>
            <p className="text-3xl font-bold mt-2">{stats.count}</p>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <h3 className="text-sm font-medium opacity-90">Categories</h3>
            <p className="text-3xl font-bold mt-2">{Object.keys(stats.byCategory).length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md mb-6">
          <div className="flex flex-wrap border-b border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <>
                {activeTab === 'overview' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1">
                      <ExpenseForm onSubmit={handleAddExpense} />
                    </div>
                    <div className="lg:col-span-2">
                      <ExpenseList
                        expenses={expenses}
                        onUpdate={handleUpdateExpense}
                        onDelete={handleDeleteExpense}
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'todo' && (
                  <ExpenseList
                    expenses={expenses}
                    onUpdate={handleUpdateExpense}
                    onDelete={handleDeleteExpense}
                    todoMode={true}
                  />
                )}

                {activeTab === 'budget' && (
                  <BudgetPlanning expenses={expenses} stats={stats} />
                )}

                {activeTab === 'analytics' && (
                  <ExpenseAnalytics expenses={expenses} stats={stats} />
                )}

                {activeTab === 'history' && (
                  <ExpenseHistory expenses={expenses} onUpdate={handleUpdateExpense} onDelete={handleDeleteExpense} />
                )}

                {activeTab === 'reports' && (
                  <ExpenseReports expenses={expenses} stats={stats} />
                )}

                {activeTab === 'export' && (
                  <ExpenseExport expenses={expenses} />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
