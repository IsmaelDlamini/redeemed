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

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Redeemed Cap",
      price: "R49.99",
      image: product_cap,
    },
    {
      id: 2,
      name: "Redeemed Hoodie",
      price: "R49.99",
      image: product_hoodie,
    },
    {
      id: 3,
      name: "Redeemed Bucket Hat",
      price: "R49.99",
      image: product_bucket_hat,
    },
    {
      id: 4,
      name: "Redeemed Striped Shirt",
      price: "R49.99",
      image: product_shirts,
    },
    {
      id: 5,
      name: "Male's Shirt",
      price: "R49.99",
      image: product_shirt,
    },
    {
      id: 6,
      name: "Warm Trackpants",
      price: "R49.99",
      image: product_trackpants,
    },
    {
      id: 7,
      name: "Red Bucket Hat",
      price: "R49.99",
      image: product_bucket_hat_2,
    },
    {
      id: 8,
      name: "Ladies Shirt",
      price: "R49.99",
      image: product_ladies_shirt,
    },
  ];

  return (
    <>
      <Header />

      <div className="w-full pt-8 bg-neutral-100 flex justify-center">
        {/* Sidebar */}
        <div className="bg-white w-[300px] flex flex-col  shadow-sm rounded-lg">
          <div className="w-full p-3 border-b border-neutral-200 font-semibold font-Raleway text-neutral-800">
            Categories and Filters
          </div>
          <div className="p-4 flex flex-col gap-4">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Category
              </label>
              <select className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400 transition">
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
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Size
              </label>
              <div className="flex gap-2 flex-wrap">
                {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    className="border border-neutral-300 rounded-lg px-3 py-1 text-sm hover:bg-neutral-200 transition"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            {/* Color */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Color
              </label>
              <div className="flex gap-2 flex-wrap">
                {["Black", "White", "Blue", "Red", "Green", "Yellow"].map(
                  (color) => (
                    <button
                      key={color}
                      className="border border-neutral-300 rounded-lg px-3 py-1 text-sm hover:bg-neutral-200 transition"
                    >
                      {color}
                    </button>
                  )
                )}
              </div>
            </div>
            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">
                Price Range
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="w-16 border border-neutral-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400 transition"
                />
                <span className="text-neutral-500">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="w-16 border border-neutral-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400 transition"
                />
              </div>
            </div>
            <button className="mt-2 bg-neutral-800 text-white rounded-lg px-4 py-2 text-sm hover:bg-neutral-700 transition">
              Apply Filters
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-[800px] flex flex-col space-y-2 items-center justify-center ml-4">
          {/* Top Bar */}
          <div className="w-full bg-white flex items-center justify-center flex-col gap-y-4 h-[15%] shadow-sm rounded-lg">
            <div className="w-full flex items-center justify-between px-6 py-2">
              <span className="text-sm text-neutral-700">
                Showing 0 products
              </span>
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm text-neutral-700">
                  Sort by:
                </label>
                <div className="relative">
                  <select
                    id="sort"
                    className="appearance-none border border-neutral-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-neutral-400 transition pr-8"
                    defaultValue="relevance"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="priceLowHigh">Price: Low to High</option>
                    <option value="priceHighLow">Price: High to Low</option>
                    <option value="newest">Newest</option>
                    <option value="rating">Rating</option>
                  </select>
                  {/* Dropdown arrow */}
                  <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400">
                    ▼
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="w-full bg-white flex items-center justify-center flex-col gap-y-4 pt-2 shadow-sm rounded-lg pb-5">
            <div className="grid grid-cols-4 gap-y-4 gap-x-2 w-[98%] mx-auto">
              {products.map((product) => (
                <div key={product.id} className="p-1 relative rounded-md ">
                  <div className="absolute top-4 right-4 z-10 border border-neutral-300 rounded-full p-2 bg-white hover:bg-neutral-100 transition duration-300">
                    <CiHeart className="text-lg" />
                  </div>

                  <div className="bg-neutral-100 py-10 mb-4 px-3 rounded-md  hover:shadow-md cursor-pointer transition-shadow duration-300">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-40 object-contain rounded-md"
                    />
                  </div>

                  <h3 className="text-balance text-base line-clamp-2 font-semibold font-Raleway mb-1 text-neutral-800">
                    {product.name}
                  </h3>

                  <p className="text-sm font-Raleway font-normal mb-2">
                    {product.price}
                  </p>

                  <div className="flex items-center text-sm">
                    <Stars />{" "}
                  </div>
                </div>
              ))}
            </div>


             <div> 

                <button className="mt-4 bg-neutral-800 text-white rounded-lg px-6 py-2 text-sm hover:bg-neutral-700 transition">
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
