import './App.css';
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Summary from "./component/summary";
import Expense from "./component/expense";
import ExpenseList from "./component/expenselist";

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, Product: "Salary", Price: 20000, type: "income" },
    { id: 2, Product: "Groceries", Price: 500, type: "expense" }
  ]);

  const addExpense = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  const deleteExpense = (id) => {
    setTransactions(
      transactions.filter(item => item.id !== id)
    );
  };

  const income = transactions
    .filter(item => item.type === "income")
    .reduce((total, item) => total + Number(item.Price), 0);

  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((total, item) => total + Number(item.Price), 0);

  const balance = income - expense;

  return (
    <div className="App">
      <BrowserRouter>
        <h1>Expense Tracker</h1>

        <Routes>
          <Route
            path="/"
            element={
              <Summary
                income={income}
                expense={expense}
                balance={balance}
              />
            }
          />

          <Route
            path="/expense"
            element={<Expense addExpense={addExpense} />}
          />

          <Route
            path="/expense-list"
            element={
              <ExpenseList
                expense={transactions}
                deleteExpense={deleteExpense}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
