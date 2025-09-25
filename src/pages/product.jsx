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
import Toast from "../components/Toast";
import products from "../data/products.jsx";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import "../css/global.css";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";
import getApiUrl from "../lib/api";
import { Helmet } from "react-helmet-async";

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
  const [toasts, setToasts] = useState([]);
  // State for product image gallery
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const location = useLocation();
  const params = useParams();
  const paramId = params?.idOrSlug;
  // If navigation provided a productId in state use it, otherwise use the route param (which may be a slug or id)
  const productIdFromState = location.state?.productId;
  const productId = productIdFromState || paramId;

  const handleSubmitReview = (e) => {
    e.preventDefault();
    // Here you would typically send the review to your backend
    // For now, we'll just close the form
    setShowReviewForm(false);
    setNewReview({ name: "", rating: 5, comment: "" });
  };

  const api_url = getApiUrl();

      const [serverProducts, setServerProducts] = useState([]);

  

  const [serverProductDetails, setServerProductDetails] = useState();

  useEffect(() => {
    if (!productId) return;
    const fetchProductDetails = async () => {
      try {
        // First try: treat param as id or server-resolvable key
        const response = await axios.get(`${api_url}/api/products/${productId}`);
        setServerProductDetails(response.data);
        return;
      } catch (err) {
        // If the direct fetch failed and we have a route param, try a slug endpoint as a fallback
        if (paramId) {
          try {
            const slugResp = await axios.get(`${api_url}/api/products/slug/${encodeURIComponent(paramId)}`);
            setServerProductDetails(slugResp.data);
            return;
          } catch (err2) {
            // final fallback: clear product details
            setServerProductDetails(undefined);
            return;
          }
        }
        // If no paramId fallback, just clear
        setServerProductDetails(undefined);
      }
    };
    fetchProductDetails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedImageIdx(0);
    setSelectedSize(null);
    setSelectedColor(null);
    setErrorMsg("");
    setShowCartPopup(false);
  }, [productId]);

  
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${api_url}/api/products`);
        setServerProducts(response.data);
        // products fetched
      } catch (error) {
        // handle fetch error
      }
    };
    fetchProducts();
  }, []);

  // location is now defined above

  const productReviews = [];

  // Add to Cart handler
  // Add to Cart handler
  const [cartPopupMsg, setCartPopupMsg] = useState("Added to cart!");
  const handleAddToCart = () => {
    if (!serverProductDetails || !selectedSize || !selectedColor) {
      setErrorMsg(
        "Please select both a size and a color before adding to cart."
      );
      setTimeout(() => setErrorMsg(""), 2500);
      return;
    }
    setErrorMsg("");
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    // Normalize product id and option strings to avoid false matches (trim/case)
    const productId = serverProductDetails._id || serverProductDetails.id || serverProductDetails.productId || null;
    const norm = (v) => (v === null || typeof v === 'undefined') ? '' : String(v).trim().toLowerCase();
    const targetSize = norm(selectedSize);
    const targetColor = norm(selectedColor);

    const existing = cart.find((item) => {
      const itemPid = item.productId || item._id || item.id;
      const itemSize = norm(item.size);
      const itemColor = norm(item.color);
      return String(itemPid) === String(productId) && itemSize === targetSize && itemColor === targetColor;
    });

    if (existing) {
      setCartPopupMsg("This item is already in your cart.");
      // show info toast
      const id = Date.now();
      setToasts((t) => [
        ...t,
        { id, message: "This item is already in your cart.", type: "info" },
      ]);
    } else {
      // Create a cart entry snapshot that includes productId and normalized options
      const cartEntry = {
        // keep old id property for existing code compatibility
        id: productId,
        productId: productId,
        cartItemId: `${productId}::${targetSize}::${targetColor}::${Date.now()}`,
        ...serverProductDetails,
        quantity: 1,
        size: selectedSize,
        color: selectedColor,
      };

      cart.push(cartEntry);
      localStorage.setItem("cart", JSON.stringify(cart));
      // Dispatch a custom event so Header updates live
      window.dispatchEvent(new Event("cartUpdated"));
      setCartPopupMsg("Added to cart!");
      const id = Date.now();
      setToasts((t) => [
        ...t,
        { id, message: "Added to cart!", type: "success" },
      ]);
    }
    setShowCartPopup(false);
  };



  return (
    <>

      <Helmet>
        <title>{serverProductDetails ? `${serverProductDetails.name} | Redeemed Empire Store` : 'Product | Redeemed Empire Store'}</title>
        <meta property="og:title" content={serverProductDetails?.name || ''} />
        <meta property="og:description" content={serverProductDetails?.short_description || ''} />
        <meta property="og:image" content={serverProductDetails?.images?.[0] || ''} />
        <meta
          property="og:url"
          content={
            typeof window !== 'undefined'
              ? serverProductDetails?.slug
                ? `${window.location.origin}/product/${serverProductDetails.slug}`
                : window.location.href
              : ''
          }
        />
        <meta property="og:type" content="product" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={serverProductDetails?.name || ''} />
        <meta name="twitter:description" content={serverProductDetails?.short_description || ''} />
        <meta name="twitter:image" content={serverProductDetails?.images?.[0] || ''} />
      </Helmet>

   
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
                    {serverProductDetails.images &&
                      serverProductDetails.images
                        .slice(0, 4)
                        .map((img, idx) => (
                          <button
                            key={img}
                            className={`w-14 h-14 md:w-24 md:h-24 rounded border-[1px] flex-shrink-0 overflow-hidden bg-white transition-all duration-200 ${
                              selectedImageIdx === idx
                                ? "border-neutral-300"
                                : "border-gray-200"
                            } hover:border-neutral-900`}
                            style={{
                              outline:
                                selectedImageIdx === idx
                                  ? "1px solid #222"
                                  : "none",
                            }}
                            onClick={() => setSelectedImageIdx(idx)}
                            tabIndex={0}
                            aria-label={`Show image ${idx + 1}`}
                          >
                            <img
                              src={img}
                              alt={`Product thumbnail ${idx + 1}`}
                              className="object-contain w-full h-full"
                            />
                          </button>
                        ))}
                  </div>
                  {/* Main Image */}
                  <div className="flex-1 flex items-center mt-24 justify-center h-full">
                    <img
                      src={
                        serverProductDetails.images[selectedImageIdx] ||
                        serverProductDetails.images[0]
                      }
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
                R{" "}
                {serverProductDetails ? (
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
                    {serverProductDetails
                      ? serverProductDetails.sizes.map((size) => (
                          <button
                            key={size}
                            className={`px-4 py-1 transition border rounded hover:bg-neutral-200 focus:bg-neutral-300 ${
                              selectedSize === size
                                ? "bg-neutral-900 text-white border-neutral-900"
                                : "border-gray-300"
                            }`}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                          >
                            {size}
                          </button>
                        ))
                      : Array(4)
                          .fill(0)
                          .map((_, i) => (
                            <span
                              key={i}
                              className="inline-block h-8 w-12 bg-gray-200 rounded animate-pulse"
                            ></span>
                          ))}
                  </div>
                </div>
                <div className="mt-4">
                  <span className="font-semibold">Color:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {serverProductDetails
                      ? serverProductDetails.colors.map((c) => (
                          <button
                            key={c.name}
                            className={`w-8 h-8 rounded-full border-2 transition ${
                              selectedColor === c.name
                                ? "ring-2 ring-neutral-900 border-neutral-900"
                                : c.border
                                ? "border-gray-300"
                                : "border-transparent"
                            } hover:ring-2 ring-neutral-300`}
                            style={{ backgroundColor: c.color }}
                            type="button"
                            aria-label={c.name}
                            onClick={() => setSelectedColor(c.name)}
                          />
                        ))
                      : Array(4)
                          .fill(0)
                          .map((_, i) => (
                            <span
                              key={i}
                              className="inline-block w-8 h-8 rounded-full bg-gray-200 animate-pulse"
                            ></span>
                          ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 mt-8 sm:flex-row relative">
                <button
                  className="flex items-center justify-center gap-2 px-8 py-2 text-sm font-normal tracking-wide text-white transition duration-300 cursor-pointer bg-neutral-900 hover:bg-gray-900"
                  onClick={handleAddToCart}
                  disabled={!serverProductDetails}
                >
                  <MdOutlineShoppingCart />
                  Add to Cart
                </button>

                {/* Error Box */}
                <div
                  className={`absolute left-0 right-0 mt-2 transition-all duration-500 z-10 ${
                    errorMsg
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0 pointer-events-none"
                  }`}
                >
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded shadow text-center">
                    {errorMsg}
                  </div>
                </div>
                {/* Toasts (minimal, modern) */}
                <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3 items-end">
                  {toasts.map((t) => (
                    <Toast
                      key={t.id}
                      id={t.id}
                      message={t.message}
                      type={t.type}
                      onClose={(id) =>
                        setToasts((cur) => cur.filter((x) => x.id !== id))
                      }
                    />
                  ))}
                </div>
              </div>

              {/* Interesting: Social Proof */}
              <div className="flex items-center gap-3 mt-6">
                <span className="flex items-center text-yellow-500">
                  {/* Star icons */}
                  {serverProductDetails ? (
                    <Stars rating={serverProductDetails.rating?.average ?? 0} />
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
                <span>Free delivery on orders over R500</span>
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

            <div className="mt-4 text-gray-700 min-h-[80px]">
              {serverProductDetails ? (
                serverProductDetails.long_description ? (
                  <ReactMarkdown >{serverProductDetails.long_description.replace(/\\n/g, '\n')}</ReactMarkdown>
                ) : (
                  <span className="text-gray-400">No description available.</span>
                )
              ) : (
                <>
                  <div className="block h-4 w-2/3 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="block h-4 w-1/2 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="block h-4 w-3/4 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="block h-4 w-1/3 bg-gray-200 rounded animate-pulse mb-2"></div>
                </>
              )}
            </div>
          </div>

          <div className="mt-14">
            <h3 className="mb-2 text-xl font-semibold">You might also like:</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-4 gap-x-2 w-full md:w-[85%]">
              {serverProducts && serverProducts.length > 0 ? (
                // Shuffle and pick 4 random products (excluding the current one)
                [...serverProducts]
                  .filter(p => p._id !== productId)
                  .sort(() => Math.random() - 0.5)
                  .slice(0, 4)
                  .map((product, index) => (
                    <div
                      key={product.id}
                      className={`relative p-1 rounded-md ${index > 1 ? "hidden sm:block" : ""}`}
                    >
                      <div className="absolute z-10 p-2 transition duration-300 bg-white border rounded-full top-4 right-4 border-neutral-300 hover:bg-neutral-100">
                        <CiHeart className="text-lg" />
                      </div>

                      <Link
                        to={`/product/${product.slug}`}
                        state={{ productId: product._id }}
                        className="block"
                        onClick={() => setServerProductDetails(undefined)}
                      >
                        <div
                          className="px-3 py-10 mb-4 transition-shadow duration-300 rounded-md cursor-pointer bg-neutral-100 hover:shadow-md"
                          onClick={() => setServerProductDetails(undefined)}
                        >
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
                          R {product.price}
                        </p>
                        <div className="flex items-center text-sm">
                          <Stars rating={product.rating?.average ?? 0} />{" "}
                        </div>
                      </Link>
                    </div>
                  ))
              ) : (
                // Loading skeletons
                Array(4).fill(0).map((_, i) => (
                  <div key={i} className={`relative p-1 rounded-md ${i > 1 ? "hidden sm:block" : ""}`}>
                    <div className="absolute z-10 p-2 bg-white border rounded-full top-4 right-4 border-neutral-300">
                      <span className="inline-block w-6 h-6 bg-gray-200 rounded-full animate-pulse"></span>
                    </div>
                    <div className="px-3 py-10 mb-4 rounded-md bg-gray-100">
                      <div className="w-full h-40 bg-gray-200 rounded-md animate-pulse"></div>
                    </div>
                    <div className="mb-1 h-5 w-3/4 bg-gray-200 rounded animate-pulse"></div>
                    <div className="mb-2 h-4 w-1/2 bg-gray-200 rounded animate-pulse"></div>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default product;
