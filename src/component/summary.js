import { useNavigate } from "react-router-dom";

function Summary({ income = 0, expense = 0, balance = 0 }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Your Balance</h2>
      <h1>₹{balance.toLocaleString("en-IN")}</h1>
      <h3>SUMMARY</h3>
      <table>
        <thead>
          <tr>
            <th>Income</th>
            <th>Expense</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ color: "green", fontWeight: "bold" }}>
              +₹{income.toLocaleString("en-IN")}
            </td>
            <td style={{ color: "red", fontWeight: "bold" }}>
              -₹{expense.toLocaleString("en-IN")}
            </td>
          </tr>
        </tbody>
      </table>

      <button onClick={() => navigate("/expense")}>Add Transaction</button>
      <button onClick={() => navigate("/expense-list")}>Expense List</button>
    </div>
  );
}

export default Summary;
