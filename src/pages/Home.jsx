import React from "react";
import { FaFire } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import heroSection from "../assets/Group_3.jpg";
import categoryLadies from "../assets/category_ladies.jpg";
import categoryMen from "../assets/category_men.jpg";
import categoryCaps from "../assets/category_caps.jpg";
import { GoArrowUpRight } from "react-icons/go";
import Stars from "../components/Stars";
import { CiHeart } from "react-icons/ci";
import Header from "../components/Header";
import Footer from "../components/Footer";
import products from "../data/products"; // Assuming you have a products data file
import { Link } from "react-router-dom";
import mobile_hero from "../assets/mobile_hero.jpg"; // Assuming you have a mobile hero image
import axios from "axios";
import { useEffect, useState } from "react";

const Home = () => {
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
        const response = await axios.get("http://localhost:5000/api/products");
        setServerProducts(response.data);
        console.log("Fetched products:", response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Header />

      <div className="bg-white">
        <div className="w-full h-[300px] md:h-[400px] bg-neutral-900 relative ">
          <img
            src={heroSection}
            alt="Banner"
            className="hidden object-cover w-full h-full md:block"
          />

          <img
            src={mobile_hero}
            alt="Banner"
            className="object-cover w-full h-full md:hidden"
          />

          <div className="absolute w-full h-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white md:[background-image:linear-gradient(to_right,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.9)_50%,rgba(0,0,0,0.5)_100%)] [background-image:linear-gradient(to_right,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.9)_50%,rgba(0,0,0,0.9)_100%)] p-4">
            <div className="w-full max-w-[1100px] mx-auto h-full gap-y-4 flex flex-col justify-center items-start px-2 md:px-0">
              <h2 className="mb-2 text-3xl font-thin leading-tight text-left md:text-6xl font-PlusJakarta">
                Wear Your <br />
                Confidence
              </h2>

              <p className="text-base md:text-lg mb-4 text-left font-PlusJakarta font-light text-wrap w-full md:w-[600px]">
                Discover the latest trends in fashion and elevate your style
                with our exclusive collection.
              </p>

              <button className="px-4 py-2 text-sm font-thin text-black transition duration-300 bg-white md:px-6 font-PlusJakarta w-fit md:text-xl ">
                SHOP NOW
              </button>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[1100px] mx-auto mt-10 md:mt-20 px-2 md:px-0">
          <h2 className="mb-8 text-xl font-normal text-center md:text-2xl md:mb-16 font-Raleway">
            SHOP BY CATEGORY
            <span className="block h-[2px] w-[30%] md:w-[10%] bg-black mt-2 mx-auto"></span>
          </h2>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 ">
            <div className="bg-neutral-200 h-[30rem] flex items-center justify-center relative">
              <img
                src={categoryLadies}
                alt="Banner"
                className="object-cover w-full h-full"
              />

              <div className="absolute top-0 bottom-0 left-0 right-0 w-full h-full p-4 bg-gradient-to-t from-neutral-950 to-transparent ">
                <div className="absolute flex flex-col w-full space-y-3 text-left text-white h-fit bottom-5 left-5">
                  <p className="text-xl font-medium font-PlusJakarta">
                    Ladies’s Fashion
                  </p>

                  <p className="text-sm font-PlusJakarta font-thin  w-[90%]">
                    Explore our latest collection of ladies' fashion.
                  </p>

                  <p className="flex items-center mt-1 text-sm font-thin underline transition duration-300 cursor-pointer font-PlusJakarta w-fit hover:text-neutral-500 underline-offset-2">
                    SHOP NOW{" "}
                    <span>
                      <GoArrowUpRight className="text-base" />
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-neutral-200 h-[30rem] flex items-center justify-center relative ">
              <img
                src={categoryMen}
                alt="Banner"
                className="object-cover w-full h-full"
              />

              <div className="absolute top-0 bottom-0 left-0 right-0 w-full h-full p-4 bg-gradient-to-t from-neutral-950 to-transparent ">
                <div className="absolute flex flex-col w-full space-y-3 text-left text-white h-fit bottom-5 left-5">
                  <p className="text-xl font-medium font-PlusJakarta">
                    Men’s Fashion
                  </p>

                  <p className="text-sm font-PlusJakarta font-thin w-[90%]">
                    Discover our exclusive collection of Men's Fashion.
                  </p>

                  <p className="flex items-center mt-1 text-sm font-thin underline transition duration-300 cursor-pointer font-PlusJakarta w-fit hover:text-neutral-500 underline-offset-2">
                    SHOP NOW{" "}
                    <span>
                      <GoArrowUpRight className="text-base" />
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-neutral-200 h-[30rem] flex items-center justify-center relative">
              <img
                src={categoryCaps}
                alt="Banner"
                className="object-cover w-full h-full"
              />

              <div className="absolute top-0 bottom-0 left-0 right-0 w-full h-full p-4 bg-gradient-to-t from-neutral-950 to-transparent ">
                <div className="absolute flex flex-col w-full space-y-3 text-left text-white h-fit bottom-5 left-5">
                  <p className="text-xl font-medium font-PlusJakarta">
                    Caps & Accessories
                  </p>

                  <p className="text-sm font-PlusJakarta font-thin w-[90%]">
                    Explore our stylish collection of caps and accessories.
                  </p>

                  <p className="flex items-center mt-1 text-sm font-thin underline transition duration-300 cursor-pointer font-PlusJakarta w-fit hover:text-neutral-500 underline-offset-2">
                    SHOP NOW{" "}
                    <span>
                      <GoArrowUpRight className="text-base" />
                    </span>
                  </p>
                </div>
              </div>
            </div>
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

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {serverProducts.map((product) => (
                <Link to={`/product/${product.slug}`} key={product._id}
                
                state={{ productId: product._id }}
                >
                  <div
                    className="relative p-1 rounded-xl"
                    onClick={() => {window.scrollTo(0, 0)
                      
                    }}
                  >
                    <div className="absolute z-10 p-2 transition duration-300 bg-white border rounded-full top-4 right-4 border-neutral-300 hover:bg-neutral-100">
                      <CiHeart className="text-xl" />
                    </div>

                    <div className="px-3 py-10 mb-4 transition-shadow duration-300 cursor-pointer bg-neutral-100 rounded-xl hover:shadow-md">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="object-contain w-full h-40 md:h-52 rounded-xl"
                      />
                    </div>

                    <h3 className="mb-1 text-base font-semibold text-balance line-clamp-2 font-Raleway text-neutral-800">
                      {product.name}
                    </h3>

                    <p className="mb-2 text-sm font-normal font-Raleway">
                      R{product.price}
                    </p>

                    <div className="flex items-center text-sm">
                      <Stars rating={product.rating.average} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <button className="block px-4 py-2 mx-auto mt-10 text-base font-thin text-white transition duration-300 cursor-pointer bg-neutral-900 md:px-6 md:mt-15 font-PlusJakarta w-fit md:text-lg">
            VIEW ALL PRODUCTS
          </button>
        </section>

        <section>
          <div className="w-full max-w-[1100px] mx-auto mt-8 px-2 md:px-0">
            <div className="grid grid-cols-1 gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <div key={index} className="p-6 bg-white">
                  <div className="flex justify-center mb-4">
                    <img
                      src={feature.img}
                      alt={feature.title}
                      className="object-contain w-14 h-14"
                      loading="lazy"
                    />
                  </div>
                  <h5 className="mb-2 text-lg font-semibold text-center">
                    {feature.title}
                  </h5>
                  <p className="text-sm text-center text-gray-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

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
