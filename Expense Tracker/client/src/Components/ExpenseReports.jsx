import React, { useState, useEffect } from 'react';

const ExpenseReports = ({ expenses }) => {
  const [reportType, setReportType] = useState('monthly');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedWeek, setSelectedWeek] = useState('');
  const [reportData, setReportData] = useState(null);

  const getDateOfISOWeek = (w, y) => {
    const simple = new Date(y, 0, 1 + (w - 1) * 7);
    const dow = simple.getDay();
    const ISOweekStart = new Date(simple);
    if (dow <= 4) {
      ISOweekStart.setDate(simple.getDate() - simple.getDay() + 1);
    } else {
      ISOweekStart.setDate(simple.getDate() + 8 - simple.getDay());
    }
    return ISOweekStart;
  };

  useEffect(() => {
    const generate = () => {
      let filteredExpenses = expenses;
      let periodLabel = '';

      if (reportType === 'monthly') {
        const startDate = new Date(selectedYear, selectedMonth - 1, 1);
        const endDate = new Date(selectedYear, selectedMonth, 0, 23, 59, 59);
        filteredExpenses = expenses.filter(exp => {
          const expDate = new Date(exp.date);
          return expDate >= startDate && expDate <= endDate;
        });
        periodLabel = new Date(selectedYear, selectedMonth - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      } else if (reportType === 'weekly') {
        if (selectedWeek) {
          const [year, week] = selectedWeek.split('-W').map(Number);
          const startDate = getDateOfISOWeek(week, year);
          const endDate = new Date(startDate);
          endDate.setDate(endDate.getDate() + 6);
          filteredExpenses = expenses.filter(exp => {
            const expDate = new Date(exp.date);
            return expDate >= startDate && expDate <= endDate;
          });
          periodLabel = `Week ${week}, ${year}`;
        }
      } else if (reportType === 'yearly') {
        filteredExpenses = expenses.filter(exp => new Date(exp.date).getFullYear() === selectedYear);
        periodLabel = selectedYear.toString();
      }

      const total = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
      const byCategory = filteredExpenses.reduce((acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
        return acc;
      }, {});

      const categoryBreakdown = Object.entries(byCategory)
        .map(([category, amount]) => ({
          category,
          amount,
          percentage: total > 0 ? (amount / total) * 100 : 0
        }))
        .sort((a, b) => b.amount - a.amount);

      const completed = filteredExpenses.filter(exp => exp.completed).length;
      const pending = filteredExpenses.length - completed;

      setReportData({
        periodLabel,
        total,
        count: filteredExpenses.length,
        categoryBreakdown,
        completed,
        pending,
        average: filteredExpenses.length > 0 ? total / filteredExpenses.length : 0,
        expenses: filteredExpenses
      });
    };
    generate();
  }, [expenses, reportType, selectedMonth, selectedYear, selectedWeek]);

  const getWeeksInYear = (year) => {
    const weeks = [];
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);
    let weekNum = 1;
    let currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      const weekStart = new Date(currentDate);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay() + 1);
      weeks.push(`${year}-W${weekNum}`);
      weekNum++;
      currentDate.setDate(currentDate.getDate() + 7);
    }
    
    return weeks.slice(0, 52);
  };

  if (!reportData) {
    return <div>Loading report...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Monthly & Weekly Reports</h2>
        <p className="text-gray-600">Generate detailed reports for your expenses</p>
      </div>

      {/* Report Controls */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="input-field"
            >
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          {reportType === 'monthly' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                  className="input-field"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                    <option key={month} value={month}>
                      {new Date(2024, month - 1).toLocaleDateString('en-US', { month: 'long' })}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="input-field"
                >
                  {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {reportType === 'weekly' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Week</label>
                <select
                  value={selectedWeek}
                  onChange={(e) => setSelectedWeek(e.target.value)}
                  className="input-field"
                >
                  <option value="">Select Week</option>
                  {getWeeksInYear(new Date().getFullYear()).map(week => (
                    <option key={week} value={week}>{week}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {reportType === 'yearly' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="input-field"
              >
                {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - 2 + i).map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Report Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <h3 className="text-sm font-medium opacity-90">Period</h3>
          <p className="text-xl font-bold mt-1">{reportData.periodLabel}</p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <h3 className="text-sm font-medium opacity-90">Total Expenses</h3>
          <p className="text-2xl font-bold mt-1">${reportData.total.toFixed(2)}</p>
        </div>
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <h3 className="text-sm font-medium opacity-90">Transactions</h3>
          <p className="text-2xl font-bold mt-1">{reportData.count}</p>
        </div>
        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <h3 className="text-sm font-medium opacity-90">Average</h3>
          <p className="text-2xl font-bold mt-1">${reportData.average.toFixed(2)}</p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Category Breakdown</h3>
        <div className="space-y-3">
          {reportData.categoryBreakdown.map((item) => (
            <div key={item.category}>
              <div className="flex justify-between items-center mb-1">
                <span className="font-medium text-gray-800">{item.category}</span>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">{item.percentage.toFixed(1)}%</span>
                  <span className="font-semibold text-gray-900">${item.amount.toFixed(2)}</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Completed Expenses</h3>
          <p className="text-3xl font-bold text-green-600">{reportData.completed}</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-2">Pending Expenses</h3>
          <p className="text-3xl font-bold text-orange-600">{reportData.pending}</p>
        </div>
      </div>
    </div>
  );
};

export default ExpenseReports;
