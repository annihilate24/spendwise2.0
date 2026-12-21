
import { useState, useEffect } from 'react';
import axios from 'axios';

import Header from './components/Header.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import EditExpenseModal from './components/EditExpenseModal.jsx';

import './App.css';

function App() {

  // Store all expenses
  const [expenses, setExpenses] = useState([]);

  // Store the expense currently being edited
  const [selectedExpense, setSelectedExpense] = useState(null);

  // Search and category filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');


  // GET: Fetch expenses from MongoDB
  useEffect(() => {

    const fetchExpenses = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/api/expenses'
        );

        setExpenses(response.data);

      } catch (error) {
        console.error('Error fetching expenses:', error);
      }
    };

    fetchExpenses();

  }, []);


  // POST: Add a new expense
  const addExpense = async (expense) => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/expenses',
        expense
      );

      setExpenses((prevExpenses) => [
        ...prevExpenses,
        response.data
      ]);

    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Failed to add expense');
    }
  };


  // PUT: Update an existing expense
  const updateExpense = async (id, updatedExpense) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/expenses/${id}`,
        updatedExpense
      );

      setExpenses((prevExpenses) =>
        prevExpenses.map((expense) =>
          expense._id === id ? response.data : expense
        )
      );

      return true;

    } catch (error) {
      console.error('Error updating expense:', error);
      alert('Failed to update expense');
      return false;
    }
  };


  // DELETE: Delete an expense
  const deleteExpense = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/expenses/${id}`
      );

      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense._id !== id)
      );

    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Failed to delete expense');
    }
  };


  // Calculate total expenses
  const totalExpenses = expenses.reduce((total, expense) => {
    return total + Number(expense.amount);
  }, 0);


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


      {/* Add Expense Form */}
      <ExpenseForm onAddExpense={addExpense} />


      {/* Total Expenses */}
      <div className="total-card">
        <p>Total Expenses</p>

        <h2>
          ₹{totalExpenses.toLocaleString('en-IN')}
        </h2>
      </div>


      {/* Expense List Heading */}
      <h2>My Expenses</h2>


      {/* Search and Category Filter */}
      <div className="filter-container">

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


      {/* Display Expense Cards */}
      {filteredExpenses.length === 0 ? (

        <p>No matching expenses found.</p>

      ) : (

        <div className="expense-grid">

          {filteredExpenses.map((expense) => (

            <div className="expense-item" key={expense._id}>

              {/* Category */}
              <div className="expense-card-top">
                <span className="expense-category">
                  {expense.category}
                </span>
              </div>


              {/* Expense Title */}
              <h3>{expense.title}</h3>


              {/* Expense Amount */}
              <h2 className="expense-amount">
                ₹{Number(expense.amount).toLocaleString('en-IN')}
              </h2>


              {/* Expense Date */}
              <p className="expense-date">
                {expense.date
                  ? new Date(expense.date).toLocaleDateString('en-IN')
                  : 'Not available'}
              </p>


              {/* Edit and Delete Buttons */}
              <div className="expense-actions">

                <button
                  className="edit-button"
                  onClick={() => setSelectedExpense(expense)}
                >
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => deleteExpense(expense._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      )}


      {/* Edit Expense Popup */}
      {selectedExpense && (

        <EditExpenseModal
          key={selectedExpense._id}
          expense={selectedExpense}
          onUpdate={updateExpense}
          onClose={() => setSelectedExpense(null)}
        />

      )}

    </div>
  );
}

export default App;
