import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onDeleteExpense }) {
  return (
    <div>
      <h2>Expense List</h2>

      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDeleteExpense={onDeleteExpense}
          />
        ))
      )}
    </div>
  );
}
