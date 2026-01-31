import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!title || !amount) return;

    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
      },
    ]);

    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="text-center mb-4">Expense Tracker</h2>

              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Expense title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <button className="btn btn-primary w-100" onClick={addExpense}>
                Add Expense
              </button>

              <hr />

              {expenses.length === 0 && (
                <p className="text-center text-muted">No expenses yet</p>
              )}

              <ul className="list-group mb-3">
                {expenses.map((e) => (
                  <li
                    key={e.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <span>{e.title}</span>
                    <div>
                      <span className="me-3 fw-bold">₹{e.amount}</span>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteExpense(e.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <h5 className="text-center">Total: ₹{total}</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
