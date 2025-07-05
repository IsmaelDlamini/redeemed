import React from "react";
import Header from "../components/Header";
import product_bucket_hat from "../assets/product_bucket_hat.png";
import product_bucket_hat_2 from "../assets/product_bucket_hat_2.png";
import product_cap from "../assets/product_cap.png";
import product_hoodie from "../assets/product_hoodie.png";
import product_ladies_shirt from "../assets/product_ladies_shirt.png";
import product_shirt from "../assets/product_shirt.png";
import product_shirts from "../assets/product_shirts.png";
import product_trackpants from "../assets/product_trackpants.png";
import Stars from "../components/Stars";
import { CiHeart } from "react-icons/ci";
import Footer from "../components/Footer";
import products from "../data/products";
import { useState, useEffect } from "react";
import { useMemo } from "react";
import axios from "axios";

const Products = () => {
  const [filters, setFilters] = useState({
    category: "",
    size: "",
    color: "",
    priceMin: "",
    priceMax: "",
  });

  const [serverProducts, setServerProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/products");
        setServerProducts(response.data);
        console.log("Fetched products:", response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    return serverProducts.filter((product) => {
      if (filters.category && product.category !== filters.category)
        return false;
      if (filters.gender && product.gender !== filters.gender) return false;
      if (filters.size && !product.sizes.includes(filters.size)) return false;
      if (
        filters.color &&
        !product.colors.some(
          (c) => c.name.toLowerCase() === filters.color.toLowerCase()
        )
      )
        return false;
      if (filters.priceMin && product.price < Number(filters.priceMin))
        return false;
      if (filters.priceMax && product.price > Number(filters.priceMax))
        return false;
      return true;
    });
  }, [filters]);

  return (
    <>
      <Header />

      <div className="flex flex-col items-start justify-center w-full px-4 pt-8 bg-neutral-100 lg:flex-row">
        {/* Sidebar */}
        <div className="bg-white w-full lg:w-[300px] mb-4 lg:mb-0 flex-shrink-0 shadow-sm rounded-lg">
          <div className="w-full p-3 font-semibold border-b border-neutral-200 font-Raleway text-neutral-800">
            Categories and Filters
          </div>
          <div className="flex flex-col gap-4 p-4">
            {/* Category */}
            <div>
              <label className="block mb-1 text-sm font-medium text-neutral-700">
                Category
              </label>
              <select className="w-full px-3 py-2 text-sm transition border rounded-lg border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400">
                <option>All</option>
                <option>T-Shirts</option>
                <option>Hoodies</option>
                <option>Jeans</option>
                <option>Jackets</option>
                <option>Accessories</option>
              </select>
            </div>

            {/* Size */}
            <div>
              <label className="block mb-1 text-sm font-medium text-neutral-700">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    className="px-3 py-1 text-sm transition border rounded-lg border-neutral-300 hover:bg-neutral-200"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <label className="block mb-1 text-sm font-medium text-neutral-700">
                Color
              </label>
              <div className="flex flex-wrap gap-2">
                {["Black", "White", "Blue", "Red", "Green", "Yellow"].map(
                  (color) => (
                    <button
                      key={color}
                      className="px-3 py-1 text-sm transition border rounded-lg border-neutral-300 hover:bg-neutral-200"
                    >
                      {color}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block mb-1 text-sm font-medium text-neutral-700">
                Price Range
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-16 px-2 py-1 text-sm transition border rounded-lg border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                />
                <span className="text-neutral-500">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="w-16 px-2 py-1 text-sm transition border rounded-lg border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                />
              </div>
            </div>

            <button className="px-4 py-2 mt-2 text-sm text-white transition rounded-lg bg-neutral-800 hover:bg-neutral-700">
              Apply Filters
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-[800px] flex flex-col space-y-4 items-center justify-center lg:ml-4">
          {/* Top Bar */}
          <div className="flex flex-col items-start justify-between w-full gap-3 px-4 py-3 bg-white rounded-lg shadow-sm sm:flex-row sm:items-center">
            <span className="text-sm text-neutral-700">
              Showing {products.length} products
            </span>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-neutral-700">
                Sort by:
              </label>
              <div className="relative">
                <select
                  id="sort"
                  className="px-3 py-2 pr-8 text-sm transition bg-white border rounded-lg appearance-none border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                  defaultValue="relevance"
                >
                  <option value="relevance">Relevance</option>
                  <option value="priceLowHigh">Price: Low to High</option>
                  <option value="priceHighLow">Price: High to Low</option>
                  <option value="newest">Newest</option>
                  <option value="rating">Rating</option>
                </select>
                <span className="absolute -translate-y-1/2 pointer-events-none right-2 top-1/2 text-neutral-400">
                  ▼
                </span>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex flex-col w-full pt-4 pb-5 bg-white rounded-lg shadow-sm gap-y-4">
            <div className="grid w-full grid-cols-2 gap-4 px-4 sm:grid-cols-3 md:grid-cols-4">
              {serverProducts.map((product) => (
                <div key={product._id} className="relative p-1 rounded-md">
                  <div className="absolute z-10 p-2 transition duration-300 bg-white border rounded-full top-4 right-4 border-neutral-300 hover:bg-neutral-100">
                    <CiHeart className="text-lg" />
                  </div>

                  <div className="px-3 py-10 mb-4 transition-shadow duration-300 rounded-md cursor-pointer bg-neutral-100 hover:shadow-md">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="object-cover w-full h-24 rounded-md md:h-32"
                    />
                  </div>

                  <h3 className="mb-1 text-sm font-semibold md:text-base text-balance line-clamp-2 font-Raleway text-neutral-800">
                    {product.name}
                  </h3>

                  <p className="mb-2 text-sm font-normal font-Raleway">
                   R {product.price}
                  </p>

                  <div className="flex items-center text-sm">
                    <Stars rating={product.rating.average} />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center w-full">
              <button className="px-6 py-2 mt-4 text-sm text-white transition rounded-lg bg-neutral-800 hover:bg-neutral-700">
                Load More Products
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Products;
