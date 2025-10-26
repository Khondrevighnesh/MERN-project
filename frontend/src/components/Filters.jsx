import React from "react";

export default function Filters({ filters, setFilters, categories }) {
  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <input
        name="search"
        placeholder="Search"
        value={filters.search}
        onChange={handleChange}
        className="p-2 border rounded flex-1 min-w-[150px]"
      />
      <select
        name="category"
        value={filters.category}
        onChange={handleChange}
        className="p-2 border rounded min-w-[150px]"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <input
        name="minPrice"
        type="number"
        placeholder="Min Price"
        value={filters.minPrice}
        onChange={handleChange}
        className="p-2 border rounded w-24"
      />
      <input
        name="maxPrice"
        type="number"
        placeholder="Max Price"
        value={filters.maxPrice}
        onChange={handleChange}
        className="p-2 border rounded w-24"
      />
      <button
        onClick={() =>
          setFilters({ category: "", search: "", minPrice: "", maxPrice: "" })
        }
        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition"
      >
        Clear
      </button>
    </div>
  );
}
