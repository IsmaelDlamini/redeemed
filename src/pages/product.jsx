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
import Footer from "../components/Footer";
import { CiHeart } from "react-icons/ci";
import Stars from "../components/Stars";
import { useState } from "react";
import products from "../data/products.jsx";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import "../css/global.css"

const product = () => {
  const [currentReview, setCurrentReview] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    comment: "",
  });

  const productId = useLocation().state?.productId;

  const handleSubmitReview = (e) => {
    e.preventDefault();
    // Here you would typically send the review to your backend
    // For now, we'll just close the form
    setShowReviewForm(false);
    setNewReview({ name: "", rating: 5, comment: "" });
  };

  const { id } = useParams();
  const productDetails = products.find((x) => x.id === id);

  const [serverProductDetails, setServerProductDetails] = useState();

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/products/${productId}`
        );
        setServerProductDetails(response.data);
        console.log("Fetched product details:", response.data);
        console.log(response);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProductDetails();
  }, []);

  const location = useLocation();

  const productReviews = [
    {
      id: 1,
      name: "Thabo M.",
      rating: 5,
      comment:
        "Great quality hat! Fits perfectly and looks awesome. Highly recommend.",
      date: "2024-05-10",
    },
    {
      id: 2,
      name: "Lerato S.",
      rating: 4,
      comment: "Very comfortable and stylish. Would buy again.",
      date: "2024-05-08",
    },
    {
      id: 3,
      name: "Sipho K.",
      rating: 5,
      comment: "Love the material and the fit. Fast delivery too!",
      date: "2024-05-05",
    },
    {
      id: 4,
      name: "Nomsa D.",
      rating: 4,
      comment: "Nice hat, but wish there were more color options.",
      date: "2024-05-02",
    },
  ];

  return (
    <>
      <Header />

      <div className="w-full bg-white">
        <div className="w-full max-w-[1000px] mx-auto pt-20 px-2 md:px-0">
          <div className="flex flex-col md:flex-row gap-y-10 gap-x-10">
            <div className="w-full md:w-[480px] h-[320px] md:h-[480px] flex items-center justify-center rounded-lg border border-gray-200 mx-auto md:mx-0">
              {serverProductDetails ? (
                <img
                  src={serverProductDetails.images[0]}
                  alt="Product"
                  className="object-contain max-w-full max-h-full"
                />
              ) : (
                <div className="loader"></div>
              )}
            </div>

            <div className="w-full md:w-auto">
              <h1 className="mt-4 text-2xl font-bold md:text-4xl">
                {serverProductDetails ? (
                  serverProductDetails.name
                ) : (
                  <span className="inline-block h-8 w-2/3 bg-gray-200 rounded animate-pulse"></span>
                )}
              </h1>
              <p className="mt-2 text-lg font-semibold font-Raleway">
                R {serverProductDetails ? (
                  serverProductDetails.price
                ) : (
                  <span className="inline-block h-6 w-24 bg-gray-200 rounded animate-pulse"></span>
                )}
              </p>
              <p className="text-sm text-gray-600 mt-2 w-full md:w-[80%]">
                {serverProductDetails ? (
                  serverProductDetails.description
                ) : (
                  <span className="block h-4 w-full bg-gray-200 rounded animate-pulse mb-1"></span>
                )}
              </p>

              <div className="mt-4">
                <div>
                  <span className="font-semibold">Size:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {serverProductDetails ? (
                      serverProductDetails.sizes.map((size) => (
                        <button
                          key={size}
                          className="px-4 py-1 transition border border-gray-300 rounded hover:bg-orange-100 focus:bg-orange-200"
                          type="button"
                        >
                          {size}
                        </button>
                      ))
                    ) : (
                      Array(4).fill(0).map((_, i) => (
                        <span key={i} className="inline-block h-8 w-12 bg-gray-200 rounded animate-pulse"></span>
                      ))
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <span className="font-semibold">Color:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {serverProductDetails ? (
                      serverProductDetails.colors.map((c) => (
                        <button
                          key={c.name}
                          className={`w-8 h-8 rounded-full border-2 ${c.border ? "border-gray-300" : "border-transparent"} hover:ring-2 ring-orange-300 transition`}
                          style={{ backgroundColor: c.color }}
                          type="button"
                          aria-label={c.name}
                        />
                      ))
                    ) : (
                      Array(4).fill(0).map((_, i) => (
                        <span key={i} className="inline-block w-8 h-8 rounded-full bg-gray-200 animate-pulse"></span>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 mt-8 sm:flex-row">
                <button className="flex items-center justify-center gap-2 px-8 py-2 text-sm font-normal tracking-wide text-white transition duration-300 cursor-pointer bg-neutral-900 hover:bg-gray-900">
                  <MdOutlineShoppingCart />
                  Add to Cart
                </button>
                <button className="flex items-center justify-center gap-2 px-8 py-2 text-sm font-normal tracking-wide transition duration-300 bg-white border border-neutral-900 text-neutral-900 hover:bg-orange-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
                    />
                  </svg>
                  Add to Favourites
                </button>
              </div>

              {/* Interesting: Social Proof */}
              <div className="flex items-center gap-3 mt-6">
                <span className="flex items-center text-yellow-500">
                  {/* Star icons */}
                  {serverProductDetails ? (
                    <Stars rating={serverProductDetails.rating.average} />
                  ) : (
                    <span className="inline-block h-5 w-24 bg-gray-200 rounded animate-pulse"></span>
                  )}
                </span>
                <span className="text-sm text-gray-600">
                  (
                  {serverProductDetails ? (
                    serverProductDetails.rating.count
                  ) : (
                    <span className="inline-block h-4 w-10 bg-gray-200 rounded animate-pulse"></span>
                  )}
                  ) Reviews
                </span>
                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                  Best Seller
                </span>
              </div>

              {/* Interesting: Delivery info */}
              <div className="flex items-center gap-2 mt-4 text-sm text-gray-700">
                <svg
                  className="w-5 h-5 text-orange-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17v-2a2 2 0 012-2h6a2 2 0 012 2v2m-2 4h-8a2 2 0 01-2-2V7a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2z"
                  />
                </svg>
                <span>Free delivery on orders over R200</span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-700">
                <svg
                  className="w-5 h-5 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                <span>30-day money-back guarantee</span>
              </div>
            </div>
          </div>

          <div className="border-t-[1px] border-gray-300 mt-10 pt-6">
            <h2 className="mt-6 text-xl font-bold">Product Details</h2>

            <p className="mt-4 text-gray-700">
              The Redeemed Bucket Hat combines style and comfort, making it an
              essential accessory for any wardrobe. Designed for versatility, it
              offers protection from the sun while complementing a wide range of
              outfits.
            </p>
            <ul className="mt-4 ml-6 space-y-2 text-gray-700 list-disc">
              <li>Breathable and lightweight design</li>
              <li>Unisex fit, suitable for all ages</li>
              <li>Available in multiple colors and sizes</li>
              <li>Easy to clean and maintain</li>
              <li>Perfect for outdoor activities and casual wear</li>
            </ul>

            <div className="mt-10 border-t-[1px] border-gray-300 pt-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Product Reviews:</h3>
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="px-4 py-2 text-white transition duration-300 rounded cursor-pointer bg-neutral-900 hover:bg-neutral-700"
                >
                  Write a Review
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleSubmitReview}
                  className="p-6 mb-6 rounded-lg bg-gray-50"
                >
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={newReview.name}
                        onChange={(e) =>
                          setNewReview({ ...newReview, name: e.target.value })
                        }
                        className="mt-1 block w-full border-gray-400 rounded-md border-[1px]  p-2"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="rating"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Rating
                      </label>
                      <select
                        id="rating"
                        value={newReview.rating}
                        onChange={(e) =>
                          setNewReview({
                            ...newReview,
                            rating: Number(e.target.value),
                          })
                        }
                        className="mt-1 block w-full border-gray-400 rounded-md border-[1px] p-2"
                      >
                        {[5, 4, 3, 2, 1].map((num) => (
                          <option key={num} value={num}>
                            {num} Stars
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="comment"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Review
                      </label>
                      <textarea
                        id="comment"
                        value={newReview.comment}
                        onChange={(e) =>
                          setNewReview({
                            ...newReview,
                            comment: e.target.value,
                          })
                        }
                        rows={4}
                        className="mt-1 block w-full border-gray-400 rounded-md border-[1px] p-2"
                        required
                      ></textarea>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 text-white transition duration-300 rounded bg-neutral-900 hover:bg-orange-600"
                      >
                        Submit Review
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowReviewForm(false)}
                        className="px-4 py-2 text-gray-700 transition duration-300 bg-gray-300 rounded hover:bg-gray-400"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="space-y-6">
                {productReviews.map((review, index) => (
                  <div
                    key={review.id}
                    className={`${
                      index === currentReview ? "block" : "hidden"
                    } bg-gray-50 p-4 rounded-lg`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{review.name}</h4>
                      <span className="text-sm text-gray-500">
                        {review.date}
                      </span>
                    </div>
                    <div className="flex items-center mt-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-500 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="mt-2 text-gray-700">{review.comment}</p>
                  </div>
                ))}
                <div className="flex justify-center gap-2 mt-4">
                  {productReviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentReview(index)}
                      className={`w-2 h-2 rounded-full ${
                        currentReview === index
                          ? "bg-orange-500"
                          : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Interesting: FAQ */}
            <div className="mt-12 border-t-[1px] border-gray-300 pt-10">
              <h3 className="mb-6 text-xl font-semibold">
                Frequently Asked Questions
              </h3>
              <div className="space-y-2">
                <details className="p-2 rounded bg-gray-50">
                  <summary className="font-medium cursor-pointer">
                    Is this hat machine washable?
                  </summary>
                  <p className="mt-1 text-sm text-gray-700">
                    Yes, it is safe for machine wash. Use cold water and gentle
                    cycle for best results.
                  </p>
                </details>
                <details className="p-2 rounded bg-gray-50">
                  <summary className="font-medium cursor-pointer">
                    What is the return policy?
                  </summary>
                  <p className="mt-1 text-sm text-gray-700">
                    You can return the product within 30 days for a full refund
                    if you are not satisfied.
                  </p>
                </details>
                <details className="p-2 rounded bg-gray-50">
                  <summary className="font-medium cursor-pointer">
                    Do you ship internationally?
                  </summary>
                  <p className="mt-1 text-sm text-gray-700">
                    Currently, we only ship within South Africa.
                  </p>
                </details>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="mb-2 text-xl font-semibold">You might also like:</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-4 gap-x-2 w-full md:w-[85%]">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className={`relative p-1 rounded-md ${
                    index > 1 ? "hidden sm:block" : ""
                  }`}
                >
                  <div className="absolute z-10 p-2 transition duration-300 bg-white border rounded-full top-4 right-4 border-neutral-300 hover:bg-neutral-100">
                    <CiHeart className="text-lg" />
                  </div>

                  <div className="px-3 py-10 mb-4 transition-shadow duration-300 rounded-md cursor-pointer bg-neutral-100 hover:shadow-md">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="object-contain w-full h-40 rounded-md"
                    />
                  </div>

                  <h3 className="mb-1 text-base font-semibold text-balance line-clamp-2 font-Raleway text-neutral-800">
                    {product.name}
                  </h3>

                  <p className="mb-2 text-sm font-normal font-Raleway">
                    {product.price}
                  </p>

                  <div className="flex items-center text-sm">
                    <Stars rating={product.rating.average} />{" "}
                  </div>

                  <div className="mt-2 w-[90%] mx-auto">
                    <button className="bg-white text-sm text-neutral-900 hover:text-white px-2 py-1 rounded hover:bg-gray-900 transition duration-300 w-full border-[1px] border-neutral-900 flex items-center justify-center gap-2">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default product;
