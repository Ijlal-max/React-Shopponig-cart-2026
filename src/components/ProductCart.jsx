import React from "react";
import { useCart } from "../Context/cartContext";
import { Link } from "react-router-dom";

import { ShoppingCart, Eye } from "lucide-react";
import { toast } from "react-toastify";

const ProductCard = ({ Product }) => {

  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(Product);

    toast.success(`${Product.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
      theme: "dark",
    });
  };

  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-800 hover:border-orange-500 transition duration-300 group">

      <div className="relative overflow-hidden">

        <img
          src={Product.image}
          alt={Product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
        />

        <span className="absolute top-3 left-3 bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-bold">
          {Product.category}
        </span>

      </div>

      <div className="p-5">

        <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">
          {Product.name}
        </h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {Product.description}
        </p>

        <div className="flex justify-between items-center mb-5">

          <span className="text-2xl font-extrabold text-orange-400">
            ₹{Number(Product.price).toFixed(2)}
          </span>

        </div>

        <div className="flex gap-3">

          <button
            onClick={handleAddToCart}
            className="flex-1 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>

          <Link
            to={`/product/${Product.id}`}
            className="p-3 bg-gray-800 text-orange-400 rounded-xl hover:bg-gray-700 transition"
          >
            <Eye className="w-6 h-6" />
          </Link>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;