import React, { useEffect, useState } from "react";
import { Helmet } from 'react-helmet-async';
// removed unused social icons
import { CiSearch } from "react-icons/ci";
import heroSection from "../assets/Group_3.jpg";
import HeroCarousel from '../components/HeroCarousel';

import { GoArrowUpRight } from "react-icons/go";
import Stars from "../components/Stars";
import { CiHeart } from "react-icons/ci";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { Link, useNavigate } from "react-router-dom";
import categoryLadies from "../assets/category_ladies.jpg";
import categoryMen from "../assets/category_men.jpg";
import categoryCaps from "../assets/category_caps.jpg";
import axios from "axios";
import getApiUrl from "../lib/api";

import image_1 from "../assets/image_1.jpg";
import image_2 from "../assets/image_2.jpg";
import image_3 from "../assets/image_3.jpg";
import image_4 from "../assets/image_4.jpg";
import image_5 from "../assets/image_5.jpg";


const Home = () => {

  const api_url = getApiUrl();

  const categories = [
    {
      name: "Ladies’s Fashion",
      description: "Explore our latest collection of ladies' fashion.",
      image: categoryLadies,
      link: "/products?category=ladies",
    },
    {
      name: "Men’s Fashion",
      description: "Discover our exclusive collection of Men's Fashion.",
      image: categoryMen,
      link: "/products?category=men",
    },
    {
      name: "Caps & Accessories",
      description: "Explore our stylish collection of caps and accessories.",
      image: categoryCaps,
      link: "/products?category=caps",
    },
  ];

  const features = [
    {
      title: "Country wide Shipping",
      description:
        "Enjoy fast and reliable delivery services that bring your purchases right to your doorstep.",
      img: "https://bytedrip.shop/wp-content/uploads/2020/09/globe-free-img.png",
    },
    {
      title: "Best Quality",
      description:
        "Experience top-notch products crafted with precision and care to ensure the highest standards.",
      img: "https://bytedrip.shop/wp-content/uploads/2020/09/quality-free-img.png",
    },
    {
      title: "Best Offers",
      description:
        "Discover unbeatable deals and discounts tailored to give you the best value for your money.",
      img: "https://bytedrip.shop/wp-content/uploads/2020/09/tag-free-img.png",
    },
    {
      title: "Secure Payments",
      description:
        "Shop with confidence knowing your transactions are protected with advanced security measures.",
      img: "https://bytedrip.shop/wp-content/uploads/2020/09/lock-free-img.png",
    },
  ];

  // Uncomment the following lines if you want to fetch products from an API
  const [serverProducts, setServerProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${api_url}/api/products`);
        setServerProducts(response.data);
        // Fetched products successfully
      } catch (error) {
        // Handle fetch error (consider showing UI feedback)
      }
    };
    fetchProducts();
  }, []);

  const [heroSearch, setHeroSearch] = useState("");
  const navigate = useNavigate();

  // Placeholder media for Instagram feed (images and short videos). Replace with real URLs later.
  const instaMedia = [
    { type: "img", src: "https://www.instagram.com/p/DLVi7djOqK9/?utm_source=ig_web_button_share_sheet&igsh=MzRlODBiNWFlZA==" },
    { type: "img", src: "/src/assets/product_shirts.png" },
    { type: "img", src: "/src/assets/product_hoodie.png" },
    { type: "img", src: "/src/assets/product_bucket_hat.png" },
    { type: "img", src: "/src/assets/product_bucket_hat_2.png" },
    { type: "img", src: "/src/assets/product_cap.png" },
    { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { type: "img", src: "/src/assets/mobile_hero.jpg" },
    { type: "video", src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" },
  ];

  return (
    <>
      <Helmet>
        <title>Redemed Empire Store</title>
        <meta property="og:title" content="Redemed Empire Store" />
        <meta property="og:description" content="Shop premium fashion & lifestyle products at Redemeed Empire Store." />
        <meta property="og:image" content="https://res.cloudinary.com/dkflbrtxw/image/upload/v1758701179/image_mjdrrh.jpg" />
        <meta property="og:url" content="https://www.redemeed-empire-store.co.za" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Redemeed Empire Store" />
        <meta name="twitter:description" content="Shop premium fashion & lifestyle products at Redemeed Empire Store." />
        <meta name="twitter:image" content="https://res.cloudinary.com/youraccount/image/upload/v1234567890/preview-image.jpg" />
      </Helmet>
      <Header />

      <div className="bg-white overflow-hidden">
          <section className="w-full bg-white">
            <div className="max-w-[1100px] mx-auto px-4 md:px-0 py-12 md:py-20">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-6 space-y-6">
                  <span className="inline-flex items-center gap-2 bg-gradient-to-r from-neutral-900 to-neutral-700 text-white px-3 py-1 rounded-full text-sm font-medium">
                    New arrivals
                  </span>

                  <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                    Wear Your
                    <br />
                    Confidence
                  </h1>

                  <p className="text-neutral-700 md:text-lg">
                    Discover the latest trends in fashion and elevate your style with our curated collections.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const q = heroSearch.trim();
                      if (q.length > 0) {
                        navigate(`/products?search=${encodeURIComponent(q)}`);
                      } else {
                        navigate('/products');
                      }
                    }}
                    className="flex gap-3 mt-4 w-full"
                  >
                    <label htmlFor="hero-search" className="sr-only">Search products</label>
                    <div className="flex items-center flex-1 bg-neutral-100 rounded-full px-3 py-2">
                      <CiSearch className="text-xl text-neutral-500" />
                      <input
                        id="hero-search"
                        value={heroSearch}
                        onChange={(e) => setHeroSearch(e.target.value)}
                        placeholder="Search for shirts, hoodies, caps..."
                        className="bg-transparent w-full outline-none px-3 text-sm"
                      />
                    </div>
                    <button className="bg-neutral-900 text-white px-5 py-2 rounded-full">Search</button>
                  </form>

                  <div className="flex items-center gap-4 mt-4">
                    <Link to="/products" className="text-neutral-900 inline-flex items-center gap-2 font-medium">
                      Browse all
                      <GoArrowUpRight className="text-sm" />
                    </Link>
                    <Link to="/products?category=ladies" className="text-sm px-3 py-2 bg-white border rounded">Shop Ladies</Link>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <HeroCarousel images={[
                    { type: 'img', src: image_1 },
                    { type: 'img', src: image_2},
                    { type: 'img', src: image_3 },
                    { type: 'img ', src: image_4 },
                    { type: 'img', src: image_5}
                  ]} />
                </div>
              </div>
            </div>
          </section>

        <div className="w-full max-w-[1100px] mx-auto mt-10 md:mt-20 px-2 md:px-0">
          <h2 className="mb-8 text-xl font-normal text-center md:text-2xl md:mb-16 font-Raleway">
            SHOP BY CATEGORY
            <span className="block h-[2px] w-[30%] md:w-[10%] bg-black mt-2 mx-auto"></span>
          </h2>

          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={cat.link}
                className="group block overflow-hidden rounded-xl shadow-sm bg-white"
              >
                <div className="relative h-56 md:h-72 lg:h-80">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="object-cover w-full h-full transform transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
                  <div className="absolute left-4 bottom-4 text-white max-w-[80%]">
                    <h3 className="text-lg font-semibold font-PlusJakarta">{cat.name}</h3>
                    <p className="text-sm mt-1 font-PlusJakarta text-white/90">{cat.description}</p>
                    <button className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-white text-neutral-900 rounded-full text-sm font-medium shadow-sm transition-all duration-200 group-hover:translate-y-0.5">
                      Shop
                      <GoArrowUpRight className="text-xs" />
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>


<section className="w-full py-10 mt-10 md:mt-15">
          <div className="w-full max-w-[1000px] mx-auto px-2 md:px-0 ">
            <h2 className="text-xl font-normal text-center md:text-2xl font-Raleway">
              FEATURED PRODUCTS
              <span className="block h-[2px] w-[30%] md:w-[10%] bg-black mt-2 mx-auto"></span>
            </h2>

            <p className="text-sm md:text-base font-PlusJakarta font-thin text-center mb-8 md:mb-15 w-full md:w-[90%] mx-auto mt-6 md:mt-10">
              Discover our exclusive collection of featured products that are
              trending this season. From stylish apparel to trendy accessories,
              we have something for everyone. Shop now and elevate your fashion
              game!
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 px-2">
              {serverProducts.length === 0
                ? Array(8)
                    .fill(0)
                    .map((_, i) => (
                      <div key={i} className="rounded-xl bg-white shadow-sm p-4 animate-pulse" />
                    ))
                : serverProducts.slice(0, 4).map((product) => {
                    const img = product.images && product.images.length ? product.images[0] : null;
                    const rating = product.rating?.average ?? 0;
                    return (
                      <article key={product._id} className="bg-white rounded-xl shadow-sm overflow-hidden group hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200">
                        <div className="relative">
                          <Link to={`/product/${product.slug}`} state={{ productId: product._id }} className="block">
                            <div className="w-full h-56 md:h-48 lg:h-56 bg-neutral-100 flex items-center justify-center overflow-hidden">
                              {img ? (
                                <img src={img} alt={product.name} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" />
                              ) : (
                                <div className="text-neutral-400">No image</div>
                              )}
                            </div>
                          </Link>

                          <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-full text-xs font-medium">{product.brand ?? "Brand"}</div>
                          <div className="absolute bottom-3 right-3 bg-neutral-900 text-white text-sm font-semibold px-3 py-1 rounded-full">R{product.price}</div>
                          <button aria-label="add to favorites" className="absolute top-3 right-3 z-20 p-2 bg-white rounded-full shadow border border-neutral-200">
                            <CiHeart className="text-lg text-neutral-700" />
                          </button>
                        </div>

                        <div className="p-4">
                          <h3 className="text-sm font-semibold line-clamp-2 text-neutral-900 mb-2">{product.name}</h3>
                          {/* <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Stars rating={rating} />
                              <span className="text-xs text-neutral-500">({product.numReviews ?? 0})</span>
                            </div>
                            {/* <div className="text-sm font-semibold text-neutral-900">R{product.price}</div> 
                          </div> */}

                          {/* <div className="mt-4 flex items-center gap-2">
                            <Link to={`/product/${product.slug}`} className="flex-1 text-center px-3 py-2 border border-neutral-300 rounded-full text-sm">View</Link>
                            <button className="px-3 py-2 bg-neutral-900 text-white rounded-full text-sm inline-flex items-center gap-2">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
                                <circle cx="9" cy="20" r="1" />
                                <circle cx="20" cy="20" r="1" />
                              </svg>
                              Add
                            </button>
                          </div> */}
                        </div>
                      </article>
                    );
                  })}
            </div>
          </div>

           <div className="text-center mt-14">
            <Link to="/products" onClick={() => window.scrollTo(0, 0)}>
              <button className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-neutral-900 to-neutral-700 text-white rounded-full shadow-lg hover:translate-y-[-2px] transform transition-all duration-200 font-medium">
                View all products
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </Link>
          </div>
        </section>


        <section className="bg-neutral-50 py-10">
          <div className="w-full max-w-[1100px] mx-auto mt-6 px-2 md:px-0">
            <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md mb-3">
                    <img src={feature.img} alt={feature.title} className="w-10 h-10 object-contain" loading="lazy" />
                  </div>
                  <h5 className="mb-2 text-base font-semibold text-neutral-900">{feature.title}</h5>
                  <p className="text-sm text-neutral-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram feed section - visually distinct gallery
        <section className="w-full bg-neutral-900 text-white py-12">
          <div className="max-w-[1200px] mx-auto px-4 md:px-0">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold">Instagram Feed</h3>
              <p className="text-sm text-neutral-300">Follow us @redeemed for more</p>
            </div>

            

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {instaMedia.map((m, i) => (
                <div key={i} className={`relative overflow-hidden rounded-lg bg-neutral-800 ${m.type === 'video' ? 'row-span-1 md:row-span-2 md:col-span-2' : ''}`}>
                  {m.type === "img" ? (
                    <img src={m.src} alt={`insta-${i}`} className="w-full h-36 md:h-44 object-cover transform transition-transform duration-500 hover:scale-105" />
                  ) : (
                    <div className="w-full h-36 md:h-44 bg-black flex items-center justify-center">
                      <video src={m.src} className="w-full h-full object-cover" muted loop playsInline />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-white/20 rounded-full p-3">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-6.518 3.759A1 1 0 017 13.999V6.001a1 1 0 011.234-.97l6.518 1.186a1 1 0 01.748.97v3.98a1 1 0 01-.248.99z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          
        </section> */}

        {/* <form action="http://localhost:5000/api/upload" method="POST" enctype="multipart/form-data">
  <input type="file" name="image" />
  <button type="submit">Upload</button>
</form> */}

        <Footer />
      </div>
    </>
  );
};

export default Home;
