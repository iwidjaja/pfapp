import { useState } from "react";
import './ExpenseForm.css';

const API_ENDPOINT = "https://lcjvq1gaud.execute-api.us-east-1.amazonaws.com/dev/entry";

export default function ExpenseForm() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const handleCategoryChange = (e) => {
    if (e.target.value === "Other") {
      const custom = prompt("Enter custom category:");
      if (custom) {
        setCustomCategory(custom);
        setCategory(custom);
      } else {
        setCategory("");
      }
    } else {
      setCustomCategory("");
      setCategory(e.target.value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);
    setError(null);
    try {
      const res = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: parseFloat(amount),
          category,
          notes,
        }),
      });
      const result = await res.text();
      if (res.ok) {
        setResponse(result);
        setAmount("");
        setCategory("");
        setNotes("");
        setCustomCategory("");
      } else {
        setError(result || `Error ${res.status}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="expense-form-container">
      <h1 className="expense-form-title">Add Entry</h1>
      <form className="expense-form" onSubmit={handleSubmit}>
        <div className="expense-form-group">
          <label htmlFor="amount" className="expense-form-label">Amount</label>
          <input
            type="number"
            id="amount"
            name="amount"
            step="0.01"
            min="0"
            required
            placeholder="0.00"
            className="expense-form-input"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
        </div>
        <div className="expense-form-group">
          <label htmlFor="category" className="expense-form-label">Category</label>
          <select
            id="category"
            name="category"
            required
            className="expense-form-input"
            value={category}
            onChange={handleCategoryChange}
          >
            <option value="">Select category...</option>
            <option value="Groceries">Groceries</option>
            <option value="Gas">Gas</option>
            <option value="Restaurants">Restaurants</option>
            <option value="Shopping">Shopping</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Bills">Bills</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Transportation">Transportation</option>
            <option value="Income">Income</option>
            <option value="Other">Other</option>
            {customCategory && <option value={customCategory}>{customCategory}</option>}
          </select>
        </div>
        <div className="expense-form-group">
          <label htmlFor="notes" className="expense-form-label">Notes</label>
          <textarea
            id="notes"
            name="notes"
            placeholder="Optional notes about this entry..."
            className="expense-form-input expense-form-textarea"
            value={notes}
            onChange={e => setNotes(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="expense-form-submit"
          disabled={loading}
        >
          {loading ? (
            <span>Submitting...</span>
          ) : (
            <span>Add Entry</span>
          )}
        </button>
      </form>
      {response && (
        <div className="expense-form-success">
          <strong>Success!</strong><br />Entry added successfully.<br /><small>Response: {response}</small>
        </div>
      )}
      {error && (
        <div className="expense-form-error">
          <strong>Error:</strong><br />{error}
        </div>
      )}
    </div>
  );
}
