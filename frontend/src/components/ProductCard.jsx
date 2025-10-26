import React from "react";
import { Link } from "react-router-dom";
import axios from "../utils/axiosConfig";

export default function ProductCard({ product, fetchProducts }) {
  const deleteProduct = async () => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`/products/${product._id}`);
    fetchProducts();
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={
          product.image ||
          `https://via.placeholder.com/400x250?text=${product.name}`
        }
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-indigo-600">{product.name}</h3>
        <p className="text-gray-500">{product.category}</p>
        <p className="text-gray-700 mt-2">
          {product.description?.slice(0, 80)}...
        </p>
        <p className="mt-2 font-semibold">
          ₹{product.price} | Stock: {product.stock} | ⭐ {product.rating}
        </p>
        <div className="flex gap-2 mt-3">
          <Link
            to={`/products/edit/${product._id}`}
            className="flex-1 text-center px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
          >
            Edit
          </Link>
          <button
            onClick={deleteProduct}
            className="flex-1 text-center px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
