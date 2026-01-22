export default function FilterBar({ filterCategory, onChangeFilter, totalAmount }) {
  return (
    <div>
      <h2>Filter</h2>

      <label>Category: </label>
      <select
        value={filterCategory}
        onChange={(e) => onChangeFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Others">Others</option>
      </select>

      <h3>Total Spent: ₹{totalAmount}</h3>
    </div>
  );
}
