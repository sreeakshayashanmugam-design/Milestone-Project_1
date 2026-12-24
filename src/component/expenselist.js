import { useNavigate } from "react-router-dom";

function ExpenseList({ expense = [], deleteExpense }) {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Transaction History</h2>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {expense.map((item) => (
            <tr key={item.id}>
              <td>{item.Product}</td>
              <td>
                {item.type === "income" ? "+" : "-"} ₹{item.Price}
              </td>
              <td style={{ color: item.type === "income" ? "green" : "red", fontWeight: "bold" }}>
                {item.type.toUpperCase()}
              </td>
              <td>
                <button
                  style={{ backgroundColor: "#D32F2F" }}
                  onClick={() => deleteExpense(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={() => navigate("/")}>Summary</button>
      <button onClick={() => navigate("/expense")}>Add Transaction</button>
    </div>
  );
}

export default ExpenseList;
