import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../utils/axiosConfig";
import ProductForm from "../components/ProductForm";

export default function ProductFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "General",
    description: "",
    stock: "",
    rating: "",
    image: "",
  });
  const [categories, setCategories] = useState([]);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await axios.get("/products");
      const uniqueCategories = [
        ...new Set(res.data.products.map((p) => p.category)),
      ];
      setCategories(uniqueCategories);
    };

    const fetchProduct = async () => {
      if (id) {
        const res = await axios.get("/products");
        const found = res.data.products.find((p) => p._id === id);
        if (found) setProduct(found);
      }
    };

    fetchCategories();
    fetchProduct();
  }, [id]);

  const handleSubmit = async (form) => {
    try {
      if (id) {
        await axios.put(`/products/${id}`, form);
        setSuccessMsg("✅ Product updated successfully!");
      } else {
        await axios.post("/products", form);
        setSuccessMsg("✅ Product added successfully!");
      }
      setTimeout(() => navigate("/products"), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-white to-indigo-100 p-6">
      <div className="w-full max-w-2xl">
        {successMsg && (
          <div className="mb-4 text-center bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg shadow-sm animate-bounce">
            {successMsg}
          </div>
        )}
        <ProductForm
          product={product}
          setProduct={setProduct}
          handleSubmit={handleSubmit}
          categories={categories}
        />
      </div>
    </div>
  );
}
