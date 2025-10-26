import React from "react";

export default function ProductForm({
  product,
  setProduct,
  handleSubmit,
  categories,
}) {
  const onSubmit = (e) => {
    e.preventDefault();
    handleSubmit(product);
  };

  const inputClass =
    "w-full p-3 border border-gray-300 rounded-lg text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200";

  return (
    <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-200">
      <h2 className="text-3xl font-bold text-center mb-6 text-indigo-700">
        {product._id ? "Edit Product" : "Add New Product"}
      </h2>

      <form onSubmit={onSubmit} className="space-y-5 text-gray-800">
        {/* Product Name */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Product Name
          </label>
          <input
            type="text"
            placeholder="Enter product name"
            value={product.name}
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
            className={inputClass}
          />
        </div>

        {/* Price + Stock */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Price (₹)
            </label>
            <input
              type="number"
              placeholder="Enter price"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
              className={inputClass}
            />
          </div>
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Stock
            </label>
            <input
              type="number"
              placeholder="Enter stock quantity"
              value={product.stock}
              onChange={(e) =>
                setProduct({ ...product, stock: e.target.value })
              }
              className={inputClass}
            />
          </div>
        </div>

        {/* Category + Rating */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Category
            </label>
            <select
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
              className={inputClass}
            >
              <option value="">Select Category</option>
              {categories.map((c, i) => (
                <option key={i} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Rating (0–5)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="5"
              placeholder="Enter rating"
              value={product.rating}
              onChange={(e) =>
                setProduct({ ...product, rating: e.target.value })
              }
              className={inputClass}
            />
          </div>
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Image URL
          </label>
          <input
            type="text"
            placeholder="Paste product image link"
            value={product.image}
            onChange={(e) => setProduct({ ...product, image: e.target.value })}
            className={inputClass}
          />
          {product.image && (
            <img
              src={product.image}
              alt="Preview"
              className="mt-3 h-48 w-full object-cover rounded-lg border border-gray-300 shadow-sm"
            />
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-semibold text-gray-700">
            Description
          </label>
          <textarea
            rows={4}
            placeholder="Enter product details"
            value={product.description}
            onChange={(e) =>
              setProduct({ ...product, description: e.target.value })
            }
            className={inputClass}
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition duration-200"
        >
          {product._id ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
}
