import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "../utils/axiosConfig";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Filters from "../components/Filters";

export default function ProductListPage() {
  const [productsData, setProductsData] = useState({
    products: [],
    total: 0,
    pages: 0,
    page: 1,
  });
  const [filters, setFilters] = useState({
    category: "",
    search: "",
    minPrice: "",
    maxPrice: "",
  });
  const [categories, setCategories] = useState([]);

  const fetchProducts = async (page = 1) => {
    const query = new URLSearchParams({ ...filters, page, limit: 6 });
    const res = await axios.get(`/products?${query}`);
    setProductsData(res.data);
    if (res.data.categories) setCategories(res.data.categories);
  };

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-indigo-600">Products</h1>
        <Link
          to="/products/add"
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          + Add Product
        </Link>
      </div>

      <Filters
        filters={filters}
        setFilters={setFilters}
        categories={categories}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productsData.products.length > 0 ? (
          productsData.products.map((p) => (
            <ProductCard
              key={p._id}
              product={p}
              fetchProducts={fetchProducts}
            />
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No products found.
          </p>
        )}
      </div>

      <Pagination
        pages={productsData.pages}
        page={productsData.page}
        setPage={fetchProducts}
      />
    </div>
  );
}
