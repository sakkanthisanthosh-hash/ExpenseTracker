import React, { useState, useMemo } from 'react';
import ExpenseForm from './ExpenseForm';

const ExpenseList = ({ expenses, onUpdate, onDelete, todoMode = false }) => {
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState('all');

  // Memoize the editing expense to avoid repeated find operations
  const editingExpense = useMemo(() => {
    return editingId ? expenses.find(exp => exp._id === editingId) : null;
  }, [expenses, editingId]);

  const categoryColors = {
    Food: 'bg-orange-100 text-orange-800',
    Transport: 'bg-blue-100 text-blue-800',
    Shopping: 'bg-pink-100 text-pink-800',
    Bills: 'bg-red-100 text-red-800',
    Entertainment: 'bg-purple-100 text-purple-800',
    Other: 'bg-gray-100 text-gray-800'
  };

  let filteredExpenses = expenses;
  
  if (todoMode) {
    filteredExpenses = expenses.filter(exp => !exp.completed);
  } else {
    if (filter === 'completed') {
      filteredExpenses = expenses.filter(exp => exp.completed);
    } else if (filter === 'pending') {
      filteredExpenses = expenses.filter(exp => !exp.completed);
    }
  }

  const handleEdit = (expense) => {
    setEditingId(expense._id);
  };

  const handleUpdate = async (expenseData) => {
    const result = await onUpdate(editingId, expenseData);
    if (result.success) {
      setEditingId(null);
    }
    return result;
  };

  const toggleComplete = async (expense) => {
    await onUpdate(expense._id, { ...expense, completed: !expense.completed });
  };

  const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="space-y-4">
      {!todoMode && (
        <div className="flex justify-between items-center mb-4">
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'pending' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Completed
            </button>
          </div>
          <div className="text-lg font-semibold text-gray-700">
            Total: <span className="text-blue-600">${totalAmount.toFixed(2)}</span>
          </div>
        </div>
      )}

      {todoMode && (
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Todo List - Pending Expenses</h3>
          <p className="text-gray-600">Total Pending: <span className="font-semibold text-orange-600">${totalAmount.toFixed(2)}</span></p>
        </div>
      )}

      {editingId ? (
        <ExpenseForm
          initialData={editingExpense}
          onSubmit={handleUpdate}
        />
      ) : (
        <div className="space-y-3">
          {filteredExpenses.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">No expenses found</p>
            </div>
          ) : (
            filteredExpenses.map((expense) => (
              <div
                key={expense._id}
                className={`card transition-all duration-200 ${
                  expense.completed ? 'opacity-75 bg-gray-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <input
                        type="checkbox"
                        checked={expense.completed}
                        onChange={() => toggleComplete(expense)}
                        className="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                      />
                      <h3 className={`text-lg font-semibold ${expense.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {expense.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryColors[expense.category]}`}>
                        {expense.category}
                      </span>
                    </div>
                    {expense.description && (
                      <p className="text-gray-600 text-sm mb-2 ml-8">{expense.description}</p>
                    )}
                    <div className="ml-8 flex items-center space-x-4 text-sm text-gray-500">
                      <span>${expense.amount.toFixed(2)}</span>
                      <span>•</span>
                      <span>{new Date(expense.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(expense)}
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

export default ExpenseList;
