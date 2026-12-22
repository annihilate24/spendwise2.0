
import { useState, useEffect } from 'react';
import axios from 'axios';

import Header from './components/Header.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import EditExpenseModal from './components/EditExpenseModal.jsx';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import './App.css';

function App() {

  const API_URL = 'http://localhost:5000/api/expenses';

  // State variables
  const [expenses, setExpenses] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch expenses from MongoDB
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const response = await axios.get(API_URL);
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  // Add expense
  const addExpense = async (expense) => {
    try {
      const response = await axios.post(API_URL, expense);

      setExpenses((prevExpenses) => [
        ...prevExpenses,
        response.data
      ]);
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  // Update expense
  const updateExpense = async (id, updatedExpense) => {
    try {
      const response = await axios.put(
        `${API_URL}/${id}`,
        updatedExpense
      );

      setExpenses((prevExpenses) =>
        prevExpenses.map((expense) =>
          expense._id === id ? response.data : expense
        )
      );

      setSelectedExpense(null);
      return true;

    } catch (error) {
      console.error('Error updating expense:', error);
      return false;
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense._id !== id)
      );

    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  // Calculate total expenses
  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  // Prepare monthly spending data for line graph
  const monthlyTotals = {};

  expenses.forEach((expense) => {
    const date = new Date(expense.date);

    if (isNaN(date.getTime())) return;

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`;

    const monthLabel = date.toLocaleString('en-IN', {
      month: 'short',
      year: 'numeric'
    });

    if (!monthlyTotals[monthKey]) {
      monthlyTotals[monthKey] = {
        month: monthLabel,
        amount: 0
      };
    }

    monthlyTotals[monthKey].amount += Number(expense.amount);
  });

  const monthlyData = Object.keys(monthlyTotals)
    .sort()
    .map((key) => monthlyTotals[key]);

  // Search and category filtering
  const filteredExpenses = expenses.filter((expense) => {

    const matchesSearch = (expense.title || '')
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      expense.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">

      {/* Header */}
      <Header />

      <div className="dashboard-top">

        {/* Left: Smaller Expense Form */}
        <div className="form-section">
          <ExpenseForm onAddExpense={addExpense} />
        </div>

        {/* Right: Larger Monthly Graph */}
        <div className="stats-section">

          <h2>Monthly Spending</h2>

          <p className="stats-subtitle">
            Track how your expenses change over time
          </p>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(value) => `₹${value}`} />
              <Tooltip
                formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`}
              />
              <Line
                type="monotone"
                dataKey="amount"
                stroke="#198754"
                strokeWidth={3}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>

          {monthlyData.length === 0 && (
            <p className="empty-message">
              Add expenses to see your monthly spending graph.
            </p>
          )}

        </div>

      </div>
      {/* Total Expenses */}
      <div className="total-card">

        <p>Total Expenses</p>

        <h2>
          ₹{totalExpenses.toLocaleString('en-IN')}
        </h2>

      </div>

      {/* Expense List Section */}
      <div className="expense-list-section">

        <h2>Your Expenses</h2>

        {/* Search and Category Filter */}
        <div className="filter-section">

          <input
            type="text"
            placeholder="Search expenses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </select>

        </div>

        {/* Expense Cards */}
        <div className="expense-grid">

          {filteredExpenses.length > 0 ? (

            filteredExpenses.map((expense) => (

              <div className="expense-item" key={expense._id}>

                <span className="expense-category">
                  {expense.category}
                </span>

                <h3>{expense.title}</h3>

                <p className="expense-amount">
                  ₹{Number(expense.amount).toLocaleString('en-IN')}
                </p>

                <p className="expense-date">
                  {new Date(expense.date).toLocaleDateString('en-IN')}
                </p>

                <div className="expense-actions">

                  <button
                    onClick={() => setSelectedExpense(expense)}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteExpense(expense._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))

          ) : (

            <p className="empty-message">
              No expenses found.
            </p>

          )}

        </div>

      </div>

      {/* Edit Expense Popup */}
      {selectedExpense && (

        <EditExpenseModal
          expense={selectedExpense}
          onClose={() => setSelectedExpense(null)}
          onUpdate={updateExpense}
        />

      )}

    </div>
  );
}

export default App;
