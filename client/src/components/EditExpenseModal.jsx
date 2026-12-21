
import { useState } from 'react';

function EditExpenseModal({ expense, onUpdate, onClose }) {

    const [title, setTitle] = useState(expense.title);
    const [amount, setAmount] = useState(String(expense.amount));
    const [category, setCategory] = useState(expense.category);

    const [date, setDate] = useState(
        expense.date
            ? new Date(expense.date).toISOString().split('T')[0]
            : ''
    );

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !amount || !category) {
            alert('Please fill all fields');
            return;
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            alert('Amount must be greater than zero');
            return;
        }

        const updatedExpense = {
            title: title.trim(),
            amount: Number(amount),
            category,
            date: date || new Date().toISOString().split('T')[0]
        };

        const success = await onUpdate(expense._id, updatedExpense);

        if (success) {
            onClose();
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>

            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="modal-header">
                    <h2>Edit Expense</h2>

                    <button
                        type="button"
                        className="close-button"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <p className="modal-subtitle">
                    Update your expense details below.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Expense Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter expense title"
                    />

                    <label>Amount (₹)</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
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

                    <div className="modal-actions">

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="update-button"
                        >
                            Update Expense
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditExpenseModal;
