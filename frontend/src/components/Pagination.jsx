import React from "react";
export default function Pagination({ pages, page, setPage }) {
  const numbers = Array.from({ length: pages }, (_, i) => i + 1);
  return (
    <div className="flex gap-2 justify-center mt-4">
      {numbers.map((n) => (
        <button
          key={n}
          onClick={() => setPage(n)}
          className={`px-3 py-1 rounded ${
            n === page ? "bg-indigo-600 text-white" : "border"
          }`}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
