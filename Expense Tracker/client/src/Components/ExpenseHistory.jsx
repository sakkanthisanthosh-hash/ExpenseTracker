import React, { useState } from 'react';
import ExpenseForm from './ExpenseForm';

const ExpenseHistory = ({ expenses, onUpdate, onDelete }) => {
  const [filters, setFilters] = useState({
    category: 'all',
    startDate: '',
    endDate: '',
    search: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [sortBy, setSortBy] = useState('date-desc');

  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'];

  let filteredExpenses = expenses.filter(exp => {
    if (filters.category !== 'all' && exp.category !== filters.category) return false;
    if (filters.startDate && new Date(exp.date) < new Date(filters.startDate)) return false;
    if (filters.endDate && new Date(exp.date) > new Date(filters.endDate)) return false;
    if (filters.search && !exp.title.toLowerCase().includes(filters.search.toLowerCase()) && 
        !exp.description?.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  // Sort expenses
  filteredExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'amount-desc') return b.amount - a.amount;
    if (sortBy === 'amount-asc') return a.amount - b.amount;
    if (sortBy === 'title-asc') return a.title.localeCompare(b.title);
    return 0;
  });

  const categoryColors = {
    Food: 'bg-orange-100 text-orange-800',
    Transport: 'bg-blue-100 text-blue-800',
    Shopping: 'bg-pink-100 text-pink-800',
    Bills: 'bg-red-100 text-red-800',
    Entertainment: 'bg-purple-100 text-purple-800',
    Other: 'bg-gray-100 text-gray-800'
  };

  const handleUpdate = async (expenseData) => {
    const result = await onUpdate(editingId, expenseData);
    if (result.success) {
      setEditingId(null);
    }
    return result;
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      startDate: '',
      endDate: '',
      search: ''
    });
  };

  const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Expense History & Filters</h2>
        <p className="text-gray-600">View and filter your expense history with advanced options</p>
      </div>

      {/* Filters */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="input-field"
              placeholder="Search expenses..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="input-field"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Sort and Summary */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field w-auto"
          >
            <option value="date-desc">Date (Newest)</option>
            <option value="date-asc">Date (Oldest)</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
            <option value="title-asc">Title (A-Z)</option>
          </select>
        </div>
        <div className="text-lg font-semibold">
          Showing <span className="text-blue-600">{filteredExpenses.length}</span> expenses
          <span className="ml-4">Total: <span className="text-green-600">${totalAmount.toFixed(2)}</span></span>
        </div>
      </div>

      {/* Expense List */}
      {editingId ? (
        <ExpenseForm
          initialData={expenses.find(exp => exp._id === editingId)}
          onSubmit={handleUpdate}
        />
      ) : (
        <div className="space-y-3">
          {filteredExpenses.length === 0 ? (
            <div className="card text-center py-12 text-gray-500">
              <p className="text-lg">No expenses found matching your filters</p>
            </div>
          ) : (
            filteredExpenses.map((expense) => (
              <div key={expense._id} className="card hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-800">{expense.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[expense.category]}`}>
                        {expense.category}
                      </span>
                      {expense.completed && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Completed
                        </span>
                      )}
                    </div>
                    {expense.description && (
                      <p className="text-gray-600 text-sm mb-2">{expense.description}</p>
                    )}
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="font-semibold text-lg text-gray-800">${expense.amount.toFixed(2)}</span>
                      <span>•</span>
                      <span>{new Date(expense.date).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                      <span>•</span>
                      <span>{new Date(expense.date).toLocaleTimeString('en-US', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setEditingId(expense._id)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(expense._id)}
                      className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ExpenseHistory;
