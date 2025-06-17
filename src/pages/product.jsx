import React from "react";
import product_bucket_hat from "../assets/product_bucket_hat.png";
import product_bucket_hat_2 from "../assets/product_bucket_hat_2.png";
import product_cap from "../assets/product_cap.png";
import product_hoodie from "../assets/product_hoodie.png";
import product_ladies_shirt from "../assets/product_ladies_shirt.png";
import product_shirt from "../assets/product_shirt.png";
import product_shirts from "../assets/product_shirts.png";
import product_trackpants from "../assets/product_trackpants.png";
import Header from "../components/Header";
import { MdOutlineShoppingCart } from "react-icons/md";

const product = () => {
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

        <div className="w-full h-screen bg-white">
            <div className="w-[1000px] mx-auto pt-20">
                <div className="flex gap-x-10">
                    <div className="w-[500px] h-[500px] flex items-center justify-center rounded-lg border border-gray-200">
                        <img
                            src={product_bucket_hat}
                            alt="Product"
                            className="object-contain"
                        />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold mt-4">Redeemed Bucket Hat</h1>
                        <p className="text-lg font-semibold mt-2">R49.99</p>
                        <p className="text-sm text-gray-600 mt-2 w-[80%]">
                            This is a stylish and comfortable bucket hat made from
                            high-quality materials. Perfect for sunny days or casual
                            outings.
                        </p>

                        <div className="mt-4">
                            <div>
                                <span className="font-semibold">Size:</span>
                                <div className="flex gap-2 mt-2">
                                    {["S", "M", "L", "XL"].map((size) => (
                                        <button
                                            key={size}
                                            className="px-4 py-1 border border-gray-300 rounded hover:bg-orange-100 focus:bg-orange-200 transition"
                                            type="button"
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-4">
                                <span className="font-semibold">Color:</span>
                                <div className="flex gap-2 mt-2">
                                    {[
                                        { name: "Black", color: "#222" },
                                        { name: "White", color: "#fff", border: true },
                                        { name: "Red", color: "#e53e3e" },
                                        { name: "Blue", color: "#2563eb" },
                                        { name: "Green", color: "#22c55e" },
                                    ].map((c) => (
                                        <button
                                            key={c.name}
                                            className={`w-8 h-8 rounded-full border-2 ${
                                                c.border ? "border-gray-300" : "border-transparent"
                                            } hover:ring-2 ring-orange-300 transition`}
                                            style={{ backgroundColor: c.color }}
                                            type="button"
                                            aria-label={c.name}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-4">
                            <button className="bg-neutral-900 cursor-pointer text-white px-8 py-2 hover:bg-gray-900 transition duration-300 font-normal tracking-wide flex items-center gap-2">
                                <MdOutlineShoppingCart />
                                Add to Cart
                            </button>
                            <button className="bg-white border border-neutral-900 text-neutral-900 px-8 py-2 hover:bg-orange-100 transition duration-300 font-normal tracking-wide flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.364l-7.682-7.682a4.5 4.5 0 010-6.364z" />
                                </svg>
                                Add to Favourites
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
);
};

export default product;
