export default function ExpenseItem({ expense, onDeleteExpense }) {
  return (
    <div>
      <p>
        <b>{expense.title}</b> - ₹{expense.amount} ({expense.category})
      </p>

      <button onClick={() => onDeleteExpense(expense.id)}>Delete</button>
    </div>
  );
}
