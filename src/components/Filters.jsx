export default function Filters({
  search, setSearch, category, setCategory, sort, setSort, clearFilters
}) {
  return (
    <div className="filters">
      <input placeholder="Search products" value={search} onChange={e => setSearch(e.target.value)} />

      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option>Electronics</option>
        <option>Fashion</option>
        <option>Accessories</option>
      </select>

      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">Sort by price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <button onClick={clearFilters}>Clear</button>
    </div>
  );
}