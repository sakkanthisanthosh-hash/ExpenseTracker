import React, { useState } from 'react';

const ExpenseExport = ({ expenses }) => {
  const [exportFormat, setExportFormat] = useState('csv');
  const [exportFilters, setExportFilters] = useState({
    category: 'all',
    startDate: '',
    endDate: '',
    completed: 'all'
  });

  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other'];

  const getFilteredExpenses = () => {
    return expenses.filter(exp => {
      if (exportFilters.category !== 'all' && exp.category !== exportFilters.category) return false;
      if (exportFilters.startDate && new Date(exp.date) < new Date(exportFilters.startDate)) return false;
      if (exportFilters.endDate && new Date(exp.date) > new Date(exportFilters.endDate)) return false;
      if (exportFilters.completed === 'completed' && !exp.completed) return false;
      if (exportFilters.completed === 'pending' && exp.completed) return false;
      return true;
    });
  };

  const exportToCSV = () => {
    const filteredExpenses = getFilteredExpenses();
    
    const headers = ['Title', 'Amount', 'Category', 'Date', 'Description', 'Completed'];
    const rows = filteredExpenses.map(exp => [
      exp.title,
      exp.amount.toFixed(2),
      exp.category,
      new Date(exp.date).toLocaleDateString(),
      exp.description || '',
      exp.completed ? 'Yes' : 'No'
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `expenses_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToJSON = () => {
    const filteredExpenses = getFilteredExpenses();
    const dataStr = JSON.stringify(filteredExpenses, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `expenses_${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExport = () => {
    if (exportFormat === 'csv') {
      exportToCSV();
    } else {
      exportToJSON();
    }
  };

  const filteredExpenses = getFilteredExpenses();
  const totalAmount = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Export Expenses</h2>
        <p className="text-gray-600">Export your expenses to CSV or JSON format</p>
      </div>

      {/* Export Options */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Export Options</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Export Format</label>
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              className="input-field"
            >
              <option value="csv">CSV (Excel Compatible)</option>
              <option value="json">JSON</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={exportFilters.category}
              onChange={(e) => setExportFilters({ ...exportFilters, category: e.target.value })}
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
              value={exportFilters.startDate}
              onChange={(e) => setExportFilters({ ...exportFilters, startDate: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              value={exportFilters.endDate}
              onChange={(e) => setExportFilters({ ...exportFilters, endDate: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={exportFilters.completed}
              onChange={(e) => setExportFilters({ ...exportFilters, completed: e.target.value })}
              className="input-field"
            >
              <option value="all">All</option>
              <option value="completed">Completed Only</option>
              <option value="pending">Pending Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Export Summary */}
      <div className="card bg-blue-50 border border-blue-200">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Export Summary</h3>
            <p className="text-gray-600">
              {filteredExpenses.length} expenses will be exported
              {totalAmount > 0 && (
                <span className="ml-2 font-semibold text-blue-600">
                  (Total: ${totalAmount.toFixed(2)})
                </span>
              )}
            </p>
          </div>
          <button
            onClick={handleExport}
            className="btn-primary px-6 py-3 text-lg"
            disabled={filteredExpenses.length === 0}
          >
            Export {exportFormat.toUpperCase()}
          </button>
        </div>
      </div>

      {/* Preview */}
      {filteredExpenses.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Preview (First 5 items)</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredExpenses.slice(0, 5).map((expense) => (
                  <tr key={expense._id}>
                    <td className="px-4 py-3 text-sm text-gray-900">{expense.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">${expense.amount.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{expense.category}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {new Date(expense.date).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      {expense.completed ? (
                        <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                          Completed
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-medium bg-orange-100 text-orange-800 rounded-full">
                          Pending
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredExpenses.length > 5 && (
            <p className="mt-4 text-sm text-gray-500 text-center">
              ... and {filteredExpenses.length - 5} more items
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ExpenseExport;
