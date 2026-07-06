import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

function Dashboard({ token }) {
  const [expenses, setExpenses] = useState([]);
  const [todos, setTodos] = useState([]);
  const [income, setIncome] = useState([]);
  const [activeTab, setActiveTab] = useState('expenses');
  const [csrfToken, setCsrfToken] = useState('');
  
  // Expense form
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  
  // Todo form
  const [todoText, setTodoText] = useState('');
  
  // Income form
  const [incomeTitle, setIncomeTitle] = useState('');
  const [incomeAmount, setIncomeAmount] = useState('');
  const [incomeSource, setIncomeSource] = useState('Salary');

  const categories = ['Food', 'Transport', 'Shopping', 'Bills'];
  const incomeSources = ['Salary', 'Freelance', 'Business', 'Investment', 'Other'];

  const getAuthHeaders = () => ({
    headers: { 
      Authorization: `Bearer ${token}`,
      'X-CSRF-Token': csrfToken
    }
  });

  const logout = () => {
    localStorage.removeItem('token');
    // setToken(null); // removed since setToken not in props
  };

  // Expense functions
  const fetchExpenses = async () => {
    try {
      const response = await axios.get(`${API_URL}/expenses`, getAuthHeaders());
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  // Todo functions
  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${API_URL}/todos`, getAuthHeaders());
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const fetchIncome = async () => {
    try {
      const response = await axios.get(`${API_URL}/income`, getAuthHeaders());
      setIncome(response.data);
    } catch (error) {
      console.error('Error fetching income:', error);
    }
  };

  useEffect(() => {
    const fetchCsrf = async () => {
      try {
        const response = await axios.get(`${API_URL}/csrf-token`);
        setCsrfToken(response.data.csrfToken);
      } catch (error) {
        console.error('Error fetching CSRF token:', error);
      }
    };
    const fetchExp = async () => {
      try {
        const response = await axios.get(`${API_URL}/expenses`, getAuthHeaders());
        setExpenses(response.data);
      } catch (error) {
        console.error('Error fetching expenses:', error);
      }
    };
    const fetchTodo = async () => {
      try {
        const response = await axios.get(`${API_URL}/todos`, getAuthHeaders());
        setTodos(response.data);
      } catch (error) {
        console.error('Error fetching todos:', error);
      }
    };
    const fetchInc = async () => {
      try {
        const response = await axios.get(`${API_URL}/income`, getAuthHeaders());
        setIncome(response.data);
      } catch (error) {
        console.error('Error fetching income:', error);
      }
    };
    fetchCsrf();
    fetchExp();
    fetchTodo();
    fetchInc();
  }, []);

  const addExpense = async (e) => {
    e.preventDefault();
    if (!title || !amount) {
      alert('Please fill in all required fields');
      return;
    }

    if (isNaN(amount) || parseFloat(amount) <= 0) {
      alert('Please enter a valid positive amount');
      return;
    }

    try {
      await axios.post(`${API_URL}/expenses`, {
        title: title.trim(),
        amount: parseFloat(amount),
        category
      }, getAuthHeaders());
      setTitle('');
      setAmount('');
      fetchExpenses();
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Failed to add expense. Please try again.');
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/expenses/${id}`, getAuthHeaders());
      fetchExpenses();
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!todoText) return;

    try {
      await axios.post(`${API_URL}/todos`, { text: todoText }, getAuthHeaders());
      setTodoText('');
      fetchTodos();
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleTodo = async (id, completed) => {
    try {
      await axios.put(`${API_URL}/todos/${id}`, { completed: !completed }, getAuthHeaders());
      fetchTodos();
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/todos/${id}`, getAuthHeaders());
      fetchTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const addIncome = async (e) => {
    e.preventDefault();
    console.log('Form submitted:', { incomeTitle, incomeAmount, incomeSource });
    
    if (!incomeTitle || !incomeAmount) {
      console.log('Missing required fields');
      return;
    }

    try {
      console.log('Sending request to:', `${API_URL}/income`);
      const response = await axios.post(`${API_URL}/income`, {
        title: incomeTitle,
        amount: parseFloat(incomeAmount),
        source: incomeSource
      }, getAuthHeaders());
      console.log('Income added successfully:', response.data);
      setIncomeTitle('');
      setIncomeAmount('');
      fetchIncome();
    } catch (error) {
      console.error('Error adding income:', error.response?.data || error.message);
    }
  };

  const deleteIncome = async (id) => {
    try {
      await axios.delete(`${API_URL}/income/${id}`, getAuthHeaders());
      fetchIncome();
    } catch (error) {
      console.error('Error deleting income:', error);
    }
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalIncome = income.reduce((sum, inc) => sum + inc.amount, 0);
  const totalSavings = totalIncome - totalExpenses;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>💰 Dashboard</h1>
        <button onClick={logout} style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      {/* Tab Navigation */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setActiveTab('expenses')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeTab === 'expenses' ? '#007bff' : '#f8f9fa',
            color: activeTab === 'expenses' ? 'white' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Expenses
        </button>
        <button
          onClick={() => setActiveTab('todos')}
          style={{
            padding: '10px 20px',
            marginRight: '10px',
            backgroundColor: activeTab === 'todos' ? '#007bff' : '#f8f9fa',
            color: activeTab === 'todos' ? 'white' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Todo List
        </button>
        <button
          onClick={() => setActiveTab('income')}
          style={{
            padding: '10px 20px',
            backgroundColor: activeTab === 'income' ? '#007bff' : '#f8f9fa',
            color: activeTab === 'income' ? 'white' : '#333',
            border: '1px solid #ddd',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Income
        </button>
      </div>

      {/* Expenses Tab */}
      {activeTab === 'expenses' && (
        <div>
          <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h2>Add New Expense</h2>
            <form onSubmit={addExpense}>
              <input
                type="text"
                placeholder="Expense title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button type="submit" style={{ backgroundColor: '#007bff', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Add Expense
              </button>
            </form>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <div style={{ backgroundColor: '#ffe8e8', padding: '15px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
              <h4>Total Expenses</h4>
              <h3 style={{ color: '#d32f2f' }}>₹{totalExpenses.toFixed(2)}</h3>
            </div>
            <div style={{ backgroundColor: '#e8f5e8', padding: '15px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
              <h4>Total Income</h4>
              <h3 style={{ color: '#2e7d32' }}>₹{totalIncome.toFixed(2)}</h3>
            </div>
            <div style={{ backgroundColor: totalSavings >= 0 ? '#e3f2fd' : '#ffebee', padding: '15px', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
              <h4>Savings</h4>
              <h3 style={{ color: totalSavings >= 0 ? '#1976d2' : '#d32f2f' }}>₹{totalSavings.toFixed(2)}</h3>
            </div>
          </div>

          <div>
            <h2>Your Expenses</h2>
            {expenses.length === 0 ? (
              <p>No expenses yet. Add your first expense above!</p>
            ) : (
              expenses.map(expense => (
                <div key={expense._id} style={{ backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '15px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0' }}>{expense.title}</h4>
                    <p style={{ margin: '0', color: '#666' }}>{expense.category} • {new Date(expense.date).toLocaleDateString()}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#d32f2f' }}>₹{expense.amount.toFixed(2)}</span>
                    <button onClick={() => deleteExpense(expense._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer' }}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Income Tab */}
      {activeTab === 'income' && (
        <div>
          <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h2>Add New Income</h2>
            <form onSubmit={addIncome}>
              <input
                type="text"
                placeholder="Income title"
                value={incomeTitle}
                onChange={(e) => setIncomeTitle(e.target.value)}
                required
                style={{ width: '95%', padding: '8px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="number"
                placeholder="Amount"
                value={incomeAmount}
                onChange={(e) => setIncomeAmount(e.target.value)}
                required
                min="0"
                step="0.01"
                style={{ width: '95%', padding: '8px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <select
                value={incomeSource}
                onChange={(e) => setIncomeSource(e.target.value)}
                style={{ width: '95%', padding: '8px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                {incomeSources.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
              <button type="submit" style={{ backgroundColor: '#28a745', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Add Income
              </button>
            </form>
          </div>

          <div>
            <h2>Your Income</h2>
            {income.length === 0 ? (
              <p>No income yet. Add your first income above!</p>
            ) : (
              income.map(inc => (
                <div key={inc._id} style={{ backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '15px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0' }}>{inc.title}</h4>
                    <p style={{ margin: '0', color: '#666' }}>{inc.source} • {new Date(inc.date).toLocaleDateString()}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#2e7d32' }}>₹{inc.amount.toFixed(2)}</span>
                    <button onClick={() => deleteIncome(inc._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer' }}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Todos Tab */}
      {activeTab === 'todos' && (
        <div>
          <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h2>Add New Todo</h2>
            <form onSubmit={addTodo}>
              <input
                type="text"
                placeholder="What do you need to do?"
                value={todoText}
                onChange={(e) => setTodoText(e.target.value)}
                style={{ width: '100%', padding: '8px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <button type="submit" style={{ backgroundColor: '#28a745', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Add Todo
              </button>
            </form>
          </div>

          <div>
            <h2>Your Todos</h2>
            {todos.length === 0 ? (
              <p>No todos yet. Add your first todo above!</p>
            ) : (
              todos.map(todo => (
                <div key={todo._id} style={{ backgroundColor: 'white', border: '1px solid #ddd', borderRadius: '8px', padding: '15px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo._id, todo.completed)}
                      style={{ transform: 'scale(1.2)' }}
                    />
                    <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#666' : '#333' }}>
                      {todo.text}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '12px', color: '#666' }}>{new Date(todo.date).toLocaleDateString()}</span>
                    <button onClick={() => deleteTodo(todo._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', padding: '5px 10px', cursor: 'pointer' }}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;