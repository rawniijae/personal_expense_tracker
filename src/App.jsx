import { useMemo, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import FilterBar from "./components/FilterBar";
import ExpenseList from "./components/ExpenseList";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All");

  function addExpense(expense) {
    setExpenses((prev) => [expense, ...prev]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  const filteredExpenses = useMemo(() => {
    if (filterCategory === "All") return expenses;
    return expenses.filter((e) => e.category === filterCategory);
  }, [expenses, filterCategory]);

  const totalAmount = useMemo(() => {
    return filteredExpenses.reduce((combined, e) => combined + e.amount, 0);
  }, [filteredExpenses]);

  return (
    <div>
      <h1>Personal Expense Tracker</h1>

      <ExpenseForm onAddExpense={addExpense} />

      <FilterBar
        filterCategory={filterCategory}
        onChangeFilter={setFilterCategory}
        totalAmount={totalAmount}
      />

      <ExpenseList expenses={filteredExpenses} onDeleteExpense={deleteExpense} />
    </div>
  );
}