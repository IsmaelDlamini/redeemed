import React, { useState, useEffect, useMemo } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import axios from "axios";
import { CiHeart } from "react-icons/ci";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Stars from "../components/Stars";

// Assets (not used directly here, but keep if you need them elsewhere)
import product_bucket_hat from "../assets/product_bucket_hat.png";
import product_bucket_hat_2 from "../assets/product_bucket_hat_2.png";
import product_cap from "../assets/product_cap.png";
import product_hoodie from "../assets/product_hoodie.png";
import product_ladies_shirt from "../assets/product_ladies_shirt.png";
import product_shirt from "../assets/product_shirt.png";
import product_shirts from "../assets/product_shirts.png";
import product_trackpants from "../assets/product_trackpants.png";

const Products = () => {
  const [serverProducts, setServerProducts] = useState([]);

  // Dynamic filter state (for filter UI)
  const [filters, setFilters] = useState({
    category: "",
    size: "",
    color: "",
    priceMin: "",
    priceMax: "",
    gender: "",
  });

  // Applied filters (for actual filtering)
  const [appliedFilters, setAppliedFilters] = useState({
    category: "",
    size: "",
    color: "",
    priceMin: "",
    priceMax: "",
    gender: "",
  });

  // Sorting state
  const [sortOption, setSortOption] = useState("relevance");

  // Mobile filters toggle
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // React Router hooks for search query
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  

  // API URL
  const api_url =
    import.meta.env.VITE_ENVIRONMENT === "PRODUCTION"
      ? import.meta.env.VITE_API_URL
      : import.meta.env.VITE_API_URL_LOCAL;

  // Fetch products from server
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
  }, [api_url]);

  // Unique filter options from serverProducts
  const categories = Array.from(
    new Set(serverProducts.map((p) => p.category))
  ).filter(Boolean);

  const sizes = Array.from(
    new Set(serverProducts.flatMap((p) => p.sizes))
  ).filter(Boolean);

  const colors = Array.from(
    new Set(serverProducts.flatMap((p) => p.colors.map((c) => c.name)))
  ).filter(Boolean);

  const genders = Array.from(
    new Set(serverProducts.map((p) => p.gender))
  ).filter(Boolean);

  // Apply filters + search + sorting
  const filteredProducts = useMemo(() => {
    let filtered = serverProducts.filter((product) => {
      if (
        appliedFilters.category &&
        product.category !== appliedFilters.category
      )
        return false;
      if (appliedFilters.gender && product.gender !== appliedFilters.gender)
        return false;
      if (appliedFilters.size && !product.sizes.includes(appliedFilters.size))
        return false;
      if (
        appliedFilters.color &&
        !product.colors.some(
          (c) => c.name.toLowerCase() === appliedFilters.color.toLowerCase()
        )
      )
        return false;
      if (
        appliedFilters.priceMin &&
        product.price < Number(appliedFilters.priceMin)
      )
        return false;
      if (
        appliedFilters.priceMax &&
        product.price > Number(appliedFilters.priceMax)
      )
        return false;
      return true;
    });

    // Apply search query param
    const q = searchQuery || "";
    const search = q.trim().toLowerCase();
    if (search.length > 0) {
      filtered = filtered.filter((product) => {
        const inName = product.name?.toLowerCase().includes(search);
        const inDesc = product.description?.toLowerCase().includes(search);
        const inBrand = product.brand?.toLowerCase().includes(search);
        const inCategory = product.category?.toLowerCase().includes(search);
        const inTags = Array.isArray(product.tags)
          ? product.tags.some((t) => t.toLowerCase().includes(search))
          : false;
        return inName || inDesc || inBrand || inCategory || inTags;
      });
    }

    // Sorting logic
    if (sortOption === "priceLowHigh") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortOption === "priceHighLow") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (sortOption === "newest") {
      filtered = [...filtered].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    } else if (sortOption === "rating") {
      filtered = [...filtered].sort(
        (a, b) => (b.rating?.average || 0) - (a.rating?.average || 0)
      );
    }
    // "relevance" = no sort (default order)

    return filtered;
  }, [appliedFilters, serverProducts, sortOption, searchQuery]);

  // Debug logging
  useEffect(() => {
    console.debug(
      "Products page searchQuery:",
      searchQuery,
      "filtered:",
      filteredProducts.length
    );
  }, [searchQuery, filteredProducts.length]);

  return (
    <>
      <Header />

      <div className="flex flex-col items-start justify-center w-full px-4 pt-8 bg-neutral-100 lg:flex-row">
        {/* Sidebar Filters */}
        <div className="bg-white w-full lg:w-[300px] mb-4 lg:mb-0 flex-shrink-0 shadow-sm rounded-lg sticky top-28 md:top-40 z-20">
          <div className="w-full p-3 font-semibold border-b border-neutral-200 font-Raleway text-neutral-800 bg-white sticky top-0 z-30 flex items-center justify-between lg:block">
            <span>Categories and Filters</span>
            <button
              className="block lg:hidden ml-2 text-neutral-700 focus:outline-none"
              onClick={() => setShowMobileFilters((v) => !v)}
              aria-label="Show filters"
            >
              {showMobileFilters ? <span>&#9650;</span> : <span>&#9660;</span>}
            </button>
          </div>

          <div
            className={`flex flex-col gap-4 p-4 ${
              showMobileFilters ? "" : "hidden"
            } lg:flex lg:p-4`}
          >
            {/* Category */}
            <div>
              <label className="block mb-1 text-sm font-medium text-neutral-700">
                Category
              </label>
              <select
                className="w-full px-3 py-2 text-sm transition border rounded-lg border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                value={filters.category}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, category: e.target.value }))
                }
              >
                <option value="">All</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Gender */}
            {genders.length > 1 && (
              <div>
                <label className="block mb-1 text-sm font-medium text-neutral-700">
                  Gender
                </label>
                <select
                  className="w-full px-3 py-2 text-sm transition border rounded-lg border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                  value={filters.gender}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, gender: e.target.value }))
                  }
                >
                  <option value="">All</option>
                  {genders.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Size */}
            <div>
              <label className="block mb-1 text-sm font-medium text-neutral-700">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={`px-3 py-1 text-sm transition border rounded-lg border-neutral-300 hover:bg-neutral-200 ${
                      filters.size === size ? "bg-neutral-800 text-white" : ""
                    }`}
                    onClick={() =>
                      setFilters((f) => ({
                        ...f,
                        size: f.size === size ? "" : size,
                      }))
                    }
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
                {colors.map((color) => (
                  <button
                    key={color}
                    className={`px-3 py-1 text-sm transition border rounded-lg border-neutral-300 hover:bg-neutral-200 ${
                      filters.color === color ? "bg-neutral-800 text-white" : ""
                    }`}
                    onClick={() =>
                      setFilters((f) => ({
                        ...f,
                        color: f.color === color ? "" : color,
                      }))
                    }
                  >
                    {color}
                  </button>
                ))}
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
                  value={filters.priceMin}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, priceMin: e.target.value }))
                  }
                />
                <span className="text-neutral-500">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="w-16 px-2 py-1 text-sm transition border rounded-lg border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                  value={filters.priceMax}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, priceMax: e.target.value }))
                  }
                />
              </div>
            </div>

            <button
              className="px-4 py-2 mt-2 text-sm text-white transition rounded-lg bg-neutral-800 hover:bg-neutral-700"
              onClick={() => {
                setAppliedFilters({ ...filters });
                if (window.innerWidth < 1024) setShowMobileFilters(false);
              }}
            >
              Apply Filters
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-[800px] flex flex-col space-y-4 items-center justify-center lg:ml-4">
          {/* Top Bar */}
          <div className="flex flex-col sticky top-40 z-30 md:relative md:top-auto items-start justify-between w-full gap-3 px-4 py-3 bg-white rounded-lg shadow-sm sm:flex-row sm:items-center">
            <span className="text-sm text-neutral-700">
              {searchQuery ? (
                <>
                  Showing {filteredProducts.length} result
                  {filteredProducts.length === 1 ? "" : "s"} for "{searchQuery}"
                  <button
                    onClick={() => {
                      const params = new URLSearchParams(location.search);
                      params.delete("search");
                      const newQuery = params.toString();
                      const base =
                        window.location.pathname +
                        (newQuery ? `?${newQuery}` : "");
                      window.history.replaceState({}, "", base);
                      setAppliedFilters((s) => ({ ...s }));
                    }}
                    className="ml-3 text-sm text-neutral-500 underline"
                  >
                    Clear
                  </button>
                </>
              ) : (
                <>
                  Showing{" "}
                  {serverProducts.length === 0
                    ? 0
                    : filteredProducts.length}{" "}
                  product
                  {filteredProducts.length === 1 ? "" : "s"}
                </>
              )}
            </span>

            {/* Products panel search removed - header search is used instead */}

            {/* Sort dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="text-sm text-neutral-700">
                Sort by:
              </label>
              <div className="relative">
                <select
                  id="sort"
                  className="px-3 py-2 pr-8 text-sm transition bg-white border rounded-lg appearance-none border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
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
              {serverProducts.length === 0 ? (
                Array(4)
                  .fill(0)
                  .map((_, i) => (
                    <div
                      key={i}
                      className="relative p-1 rounded-md animate-pulse bg-neutral-100"
                    >
                      <div className="px-3 py-4 mb-1 rounded-md">
                        <div className="w-full h-24 md:h-32 bg-gray-200 rounded-md"></div>
                      </div>
                      <div className="pb-4 pl-3">
                        <div className="mb-1 h-5 w-3/4 bg-gray-200 rounded"></div>
                        <div className="mb-2 h-4 w-1/2 bg-gray-200 rounded"></div>
                        <div className="flex items-center h-4 w-1/3 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  ))
              ) : filteredProducts.length === 0 ? (
                <div className="col-span-2 sm:col-span-3 md:col-span-4 p-8 text-center">
                  <h3 className="mb-2 text-xl font-semibold">
                    No products found
                  </h3>
                  <p className="mb-4 text-sm text-neutral-600">
                    We couldn't find any products matching your search or
                    filters.
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      className="px-4 py-2 text-sm text-white bg-neutral-800 rounded-md"
                      onClick={() => {
                        setAppliedFilters({
                          category: "",
                          size: "",
                          color: "",
                          priceMin: "",
                          priceMax: "",
                          gender: "",
                        });
                        setFilters({
                          category: "",
                          size: "",
                          color: "",
                          priceMin: "",
                          priceMax: "",
                          gender: "",
                        });
                      }}
                    >
                      Clear Filters
                    </button>

                    <button
                      className="px-4 py-2 text-sm text-neutral-800 bg-white border rounded-md"
                      onClick={() => {
                        const params = new URLSearchParams(
                          window.location.search
                        );
                        params.delete("search");
                        const newQuery = params.toString();
                        const base =
                          window.location.pathname +
                          (newQuery ? `?${newQuery}` : "");
                        window.history.replaceState({}, "", base);
                        setAppliedFilters((s) => ({ ...s }));
                      }}
                    >
                      Clear Search
                    </button>
                  </div>
                </div>
              ) : (
                filteredProducts.map((product) => (
                  <Link
                    to={`/product/${product.slug}`}
                    state={{ productId: product._id }}
                    key={product._id}
                  >
                    <div className="relative p-1 rounded-md">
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
                        <Stars rating={product.rating?.average ?? 0} />
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Products;
