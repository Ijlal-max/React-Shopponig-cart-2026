import React, { useState } from "react";

import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import ProductCart from "../components/ProductCart";

import { useCart } from "../Context/cartContext";

const ProductList = () => {

  const { products } = useCart();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const filterProducts = products.filter((item) => {

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "ALL" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">

      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <h2 className="text-2xl font-extrabold mx-auto px-4 pt-4">
        Featured Gear ({filterProducts.length} Items)
      </h2>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center">

        {filterProducts.map((item) => (
          <ProductCart
            key={item.id}
            Product={item}
          />
        ))}

      </div>

      {filterProducts.length === 0 && (
        <p className="text-center text-gray-400 text-xl mt-10">
          No products found!
        </p>
      )}

    </div>
  );
};

export default ProductList;