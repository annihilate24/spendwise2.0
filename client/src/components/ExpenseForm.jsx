
import { useState } from 'react';

function ExpenseForm({ onAddExpense }) {

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Check required fields
    if (!title.trim() || !amount || !category) {
      alert('Please fill all fields');
      return;
    }

    // Validate amount
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      alert('Amount must be greater than zero');
      return;
    }

    // Create expense object
    const newExpense = {
      title: title.trim(),
      amount: Number(amount),
      date: date || new Date().toISOString().split('T')[0],
      category
    };

    // Send expense to App.jsx
    onAddExpense(newExpense);

    // Clear form
    setTitle('');
    setAmount('');
    setCategory('');
    setDate('');
  };

  return (
    <div className="expense-form-container">

      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit}>

        <label>Expense Title</label>

        <input
          type="text"
          placeholder="Enter expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Amount (₹)</label>

        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <label>Expense Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Category</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >

          <option value="">Select category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>

        </select>

        <button type="submit" className="add-button">
          Add Expense
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;
