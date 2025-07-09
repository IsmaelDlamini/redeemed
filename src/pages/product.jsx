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
import { FaCheckCircle } from "../components/FaCheckCircle";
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
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [showCartPopup, setShowCartPopup] = useState(false);
  // State for product image gallery
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const productId = useLocation().state?.productId;

  const handleSubmitReview = (e) => {
    e.preventDefault();
    // Here you would typically send the review to your backend
    // For now, we'll just close the form
    setShowReviewForm(false);
    setNewReview({ name: "", rating: 5, comment: "" });
  };
  const api_url =
    import.meta.env.VITE_ENVIRONMENT == "PRODUCTION"
      ? import.meta.env.VITE_API_URL
      : import.meta.env.VITE_API_URL_LOCAL;

  const { id } = useParams();
  const productDetails = products.find((x) => x.id === id);

  const [serverProductDetails, setServerProductDetails] = useState();

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(
          `${api_url}/api/products/${productId}`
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


    const [serverProducts, setServerProducts] = useState([]);
    useEffect(() => {
      const fetchProducts = async () => {
        try {
          const response = await axios.get(`${api_url}/api/products`);
          setServerProducts(response.data);
          console.log("Fetched products:", response.data);
        } catch (error) {
          console.error("Error fetching products:", error);
        }
      };
      fetchProducts();
    }, []);

  const location = useLocation();

  const productReviews = [
   
  ];

  // Add to Cart handler
  // Add to Cart handler
  const [cartPopupMsg, setCartPopupMsg] = useState("Added to cart!");
  const handleAddToCart = () => {
    if (!serverProductDetails || !selectedSize || !selectedColor) {
      setErrorMsg("Please select both a size and a color before adding to cart.");
      setTimeout(() => setErrorMsg(""), 2500);
      return;
    }
    setErrorMsg("");
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === serverProductDetails.id && item.size === selectedSize && item.color === selectedColor);
    if (existing) {
      setCartPopupMsg("This item is already in your cart.");
    } else {
      cart.push({ ...serverProductDetails, quantity: 1, size: selectedSize, color: selectedColor });
      localStorage.setItem('cart', JSON.stringify(cart));
      // Dispatch a custom event so Header updates live
      window.dispatchEvent(new Event('cartUpdated'));
      setCartPopupMsg("Added to cart!");
    }
    setShowCartPopup(true);
  };


  return (
    <>
      <Header />

      <div className="w-full bg-white">
        <div className="w-full max-w-[1000px] mx-auto md:pt-20 pt-8 px-4 md:px-0">
          <div className="flex flex-col md:flex-row md:gap-y-10 md:gap-x-10 gap-y-5">
            <h1 className="block md:hidden mt-1 mb-0 text-3xl font-bold text-left">
                {serverProductDetails ? (
                  serverProductDetails.name
                ) : (
                  <span className="inline-block h-8 w-2/3 bg-gray-200 rounded animate-pulse"></span>
                )}
              </h1>
            <div className="w-full md:w-[480px] h-[320px] md:h-[480px] flex flex-col md:flex-row items-center justify-center rounded-lg border border-gray-200 mx-auto md:mx-0 relative">
              {/* Mobile: Product Name above image */}
          
              {/* Product Image Gallery */}
              {serverProductDetails ? (
                <div className="flex w-full h-full items-center justify-center relative">
                  {/* Thumbnails (left on desktop, top on mobile) */}
                  {/* Desktop: vertical left, Mobile: horizontal above */}
                  <div className="absolute md:static left-4 md:left-0 top-4 md:top-0 -translate-x-0 md:translate-x-0 flex md:flex-col flex-row md:mr-4 md:mb-0 mb-2 md:space-y-2 space-x-2 md:space-x-0 z-10">
                    {serverProductDetails.images && serverProductDetails.images.slice(0, 4).map((img, idx) => (
                      <button
                        key={img}
                        className={`w-14 h-14 md:w-24 md:h-24 rounded border-[1px] flex-shrink-0 overflow-hidden bg-white transition-all duration-200 ${selectedImageIdx === idx ? 'border-neutral-300' : 'border-gray-200'} hover:border-neutral-900`}
                        style={{ outline: selectedImageIdx === idx ? '1px solid #222' : 'none' }}
                        onClick={() => setSelectedImageIdx(idx)}
                        tabIndex={0}
                        aria-label={`Show image ${idx + 1}`}
                      >
                        <img src={img} alt={`Product thumbnail ${idx + 1}`} className="object-contain w-full h-full" />
                      </button>
                    ))}
                  </div>
                  {/* Main Image */}
                  <div className="flex-1 flex items-center mt-24 justify-center h-full">
                    <img
                      src={serverProductDetails.images[selectedImageIdx] || serverProductDetails.images[0]}
                      alt="Product"
                      className="object-contain max-w-full max-h-full"
                    />
                  </div>
                </div>
              ) : (
                <div className="loader"></div>
              )}
            </div>

            {/* Desktop: Product Name in normal position */}
            <div className="w-full md:w-auto">
              <h1 className="hidden md:block mt-4 text-4xl font-bold md:text-5xl">
                {serverProductDetails ? (
                  serverProductDetails.name
                ) : (
                  <span className="inline-block h-8 w-2/3 bg-gray-200 rounded animate-pulse"></span>
                )}
              </h1>
              <p className="mt-2 text-2xl font-light font-Raleway">
                R {serverProductDetails ? (
                   serverProductDetails.price
                ) : (
                  <span className="inline-block h-6 w-24 bg-gray-200 rounded animate-pulse"></span>
                )}
              </p>
              <p className="text-sm text-gray-600 mt-2 w-full md:w-[80%]">
                {serverProductDetails ? (
                  serverProductDetails.short_description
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
                          className={`px-4 py-1 transition border rounded hover:bg-neutral-200 focus:bg-neutral-300 ${selectedSize === size ? 'bg-neutral-900 text-white border-neutral-900' : 'border-gray-300'}`}
                          type="button"
                          onClick={() => setSelectedSize(size)}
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
                          className={`w-8 h-8 rounded-full border-2 transition ${selectedColor === c.name ? 'ring-2 ring-neutral-900 border-neutral-900' : (c.border ? 'border-gray-300' : 'border-transparent')} hover:ring-2 ring-neutral-300`}
                          style={{ backgroundColor: c.color }}
                          type="button"
                          aria-label={c.name}
                          onClick={() => setSelectedColor(c.name)}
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

              <div className="flex flex-col gap-4 mt-8 sm:flex-row relative">
                <button className="flex items-center justify-center gap-2 px-8 py-2 text-sm font-normal tracking-wide text-white transition duration-300 cursor-pointer bg-neutral-900 hover:bg-gray-900"
                  onClick={handleAddToCart}
                  disabled={!serverProductDetails}
                >
                  <MdOutlineShoppingCart />
                  Add to Cart
                </button>
               
                {/* Error Box */}
                <div
                  className={`absolute left-0 right-0 mt-2 transition-all duration-500 z-10 ${errorMsg ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'}`}
                >
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded shadow text-center">
                    {errorMsg}
                  </div>
                </div>
                {/* Cart Added Popup */}
                {showCartPopup && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-40">
                    <div className="bg-white rounded-lg shadow-lg p-8 max-w-xs w-full flex flex-col items-center relative animate-fade-in">
                      <button
                        className="absolute top-2 right-2 text-2xl text-gray-400 hover:text-gray-700 focus:outline-none"
                        onClick={() => setShowCartPopup(false)}
                        aria-label="Close popup"
                      >
                        &times;
                      </button>
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                        <FaCheckCircle className="w-10 h-10 text-green-600" />
                      </div>
                      <p className="text-lg font-semibold text-green-700 mb-2">{cartPopupMsg}</p>
                      <button
                        className="mt-2 px-4 py-2 bg-neutral-900 text-white rounded hover:bg-orange-600 transition"
                        onClick={() => { window.location.href = '/cart'; }}
                      >
                        Go to Cart
                      </button>
                    </div>
                  </div>
                )}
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
              <h3 className="text-xl font-semibold mb-4">Product Reviews:</h3>
              <div className="p-6 mb-6 rounded-lg bg-gray-50 text-center text-gray-500 text-base">
                Product reviews not available
              </div>
            </div>

          
          </div>

          <div className="mt-14">
            <h3 className="mb-2 text-xl font-semibold">You might also like:</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-4 gap-x-2 w-full md:w-[85%]">
              {serverProducts.map((product, index) => (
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
