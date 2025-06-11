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
import product_hoodie from "../assets/product_hoodie.png";
import product_bucket_hat from "../assets/product_bucket_hat.png";
import product_cap from "../assets/product_cap.png";
import { CiStar } from "react-icons/ci";
import Stars from "../components/Stars";
import product_shirt from "../assets/product_shirt.png";
import product_shirts from "../assets/product_shirts.png";
import product_trackpants from "../assets/product_trackpants.png";
import product_ladies_shirt from "../assets/product_ladies_shirt.png";
import product_bucket_hat_2 from "../assets/product_bucket_hat_2.png";
import { CiHeart } from "react-icons/ci";

const Home = () => {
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
      name: "Shirt",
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

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="w-full py-3  bg-neutral-900 text-white ">
          <div className="w-[1100px] mx-auto flex items-center justify-between">
            <p className="flex items-center font-Outfit">
              <span>
                <IoLocationSharp />
              </span>{" "}
              64 Malelane, Arizona{" "}
            </p>
            <p className="flex items-center font-Outfit">
              <span className="text-orange-500 ">
                <FaFire />
              </span>{" "}
              Flash sale, limited time only 50% off
            </p>

            <p className="flex items-center gap-2 text-xl ">
              <RiInstagramFill />

              <RiWhatsappFill />

              <FaFacebook />
            </p>
          </div>
        </div>

        <div className="mx-auto w-[1100px] flex items-center justify-between py-3 mt-4 pb-6 bg-white">
          <div className="flex items-center gap-x-4">
            <p className="font-Montserrat font-bold text-2xl">REDEEMED</p>

            <div className="font-Outfit flex items-center gap-4 text-base ">
              <p>ALL PRODUCTS</p> <p>MEN</p> <p>WOMEN</p>
            </div>
          </div>

          <div className="rounded-full w-[300px] h-10 flex items-center px-4 border-[1px] border-neutral-600">
            <input
              type="text"
              placeholder="Search for product..."
              className="w-full h-full bg-transparent outline-none text-neutral-900 font-Outfit placeholder:font-Outfit placeholder:font-extralight placeholder:text-neutral-800"
            />
            <span className="text-neutral-500 text-2xl cursor-pointer">
              <CiSearch />
            </span>{" "}
            {/* Search icon */}
          </div>
        </div>
      </header>

      <div className="w-full h-[400px] bg-neutral-900 relative ">
        <img
          src={heroSection}
          alt="Banner"
          className="w-full h-full object-cover"
        />

        <div class="absolute w-full h-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white [background-image:linear-gradient(to_right,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.9)_50%,rgba(0,0,0,0)_100%)] p-4">
          <div className="w-[1100px] mx-auto  h-full gap-y-4 flex flex-col justify-center items-start">
            <h2 className="text-6xl mb-2 text-left font-PlusJakarta font-thin leading-tight">
              Wear Your <br />
              Confidence
            </h2>

            <p className="text-lg mb-4 text-left font-PlusJakarta font-light text-wrap w-[600px]">
              Discover the latest trends in fashion and elevate your style with
              our exclusive collection.
            </p>

            <button className="bg-white text-black px-6 py-2 transition duration-300 font-PlusJakarta font-thin w-fit text-xl">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>

      <div className="w-[900px] mx-auto mt-15">
        <h2 className="text-2xl font-normal mb-12 text-center font-PlusJakarta">
          Shop by Category
          <span className="block h-[2px] w-[10%] bg-black mt-2 mx-auto"></span>
        </h2>

        <div className="w-full grid grid-cols-3 gap-4">
          <div className="bg-neutral-200 h-96 flex items-center justify-center relative">
            <img
              src={categoryLadies}
              alt="Banner"
              className="w-full h-full object-cover"
            />

            <div className="w-full h-full absolute  top-0 left-0 right-0 bottom-0 p-4 bg-gradient-to-t from-neutral-950 to-transparent ">
              <div className="flex flex-col w-full h-fit text-left text-white absolute bottom-5 left-5 space-y-3">
                <p className="text-xl font-PlusJakarta font-medium">
                  Ladies’s Fashion
                </p>

                <p className="text-sm font-PlusJakarta font-thin  w-[90%]">
                  Explore our latest collection of ladies' fashion.
                </p>

                <p className=" flex items-center underline text-sm font-PlusJakarta font-thin w-fit mt-1 cursor-pointer transition duration-300 hover:text-neutral-500 underline-offset-2">
                  SHOP NOW{" "}
                  <span>
                    <GoArrowUpRight className="text-base" />
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-neutral-200 h-96 flex items-center justify-center relative">
            <img
              src={categoryMen}
              alt="Banner"
              className="w-full h-full object-cover"
            />

            <div className="w-full h-full absolute  top-0 left-0 right-0 bottom-0 p-4 bg-gradient-to-t from-neutral-950 to-transparent ">
              <div className="flex flex-col w-full h-fit text-left text-white absolute bottom-5 left-5 space-y-3">
                <p className="text-xl font-PlusJakarta font-medium">
                  Men’s Fashion
                </p>

                <p className="text-sm font-PlusJakarta font-thin w-[90%]">
                  Discover our exclusive collection of Men's Fashion.
                </p>

                <p className=" flex items-center underline text-sm font-PlusJakarta font-thin w-fit mt-1 cursor-pointer transition duration-300 hover:text-neutral-500 underline-offset-2">
                  SHOP NOW{" "}
                  <span>
                    <GoArrowUpRight className="text-base" />
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-neutral-200 h-96 flex items-center justify-center relative">
            <img
              src={categoryCaps}
              alt="Banner"
              className="w-full h-full object-cover"
            />

            <div className="w-full h-full absolute  top-0 left-0 right-0 bottom-0 p-4 bg-gradient-to-t from-neutral-950 to-transparent ">
              <div className="flex flex-col w-full h-fit text-left text-white absolute bottom-5 left-5 space-y-3">
                <p className="text-xl font-PlusJakarta font-medium">
                  Caps & Accessories
                </p>

                <p className="text-sm font-PlusJakarta font-thin w-[90%]">
                  Explore our stylish collection of caps and accessories.
                </p>

                <p className=" flex items-center underline text-sm font-PlusJakarta font-thin w-fit mt-1 cursor-pointer transition duration-300 hover:text-neutral-500 underline-offset-2">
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

      <section className="w-full py-10 mt-15">
        <div className="w-[900px] mx-auto ">
          <h2 className="text-2xl font-normal text-center font-PlusJakarta">
            Featured Products
            <span className="block h-[2px] w-[10%] bg-black mt-2 mx-auto"></span>
          </h2>

          <p className="text-base font-PlusJakarta font-thin text-center mb-15 w-[90%] mx-auto mt-10">
            Discover our exclusive collection of featured products that are
            trending this season. From stylish apparel to trendy accessories, we
            have something for everyone. Shop now and elevate your fashion game!
          </p>

          <div className="grid grid-cols-4 gap-4">
            {products.map((product) => (
              <div key={product.id} className="p-1 rounded relative">
                <div className="absolute bottom-4 right-4 z-10">
                  <CiHeart className="text-2xl" />
                </div>

                <div className="bg-neutral-100 py-10 mb-4 px-3  hover:shadow-md cursor-pointer transition-shadow duration-300">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover rounded"
                  />
                </div>

                <h3 className="text-balance text-sm font-semibold font-PlusJakarta mb-1 text-neutral-700">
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
        </div>

        <button className="bg-neutral-900  text-white px-6 py-2 mt-15 cursor-pointer transition duration-300 font-PlusJakarta font-thin w-fit mx-auto block">
          VIEW ALL PRODUCTS
        </button>
      </section>

      <section>
        <div className="w-[1100px] mx-auto mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-10">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-white p-6"
        >
          <div className="flex justify-center mb-4">
            <img
              src={feature.img}
              alt={feature.title}
              className="w-14 h-14 object-contain"
              loading="lazy"
            />
          </div>
          <h5 className="text-lg font-semibold text-center mb-2">
            {feature.title}
          </h5>
          <p className="text-sm text-gray-600 text-center">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
        </div>
      
      </section>

      <footer className="bg-neutral-900 text-white mt-20">
  <div className="w-[1100px] mx-auto py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
    {/* Brand Info */}
    <div className="">
      <h3 className="text-2xl font-bold font-Montserrat mb-4">REDEEMED</h3>
      <p className="text-sm font-Outfit text-gray-300">
        Wear your confidence with REDEEMED — bringing you quality, style, and unbeatable offers all across the country.
      </p>
    </div>

    {/* Navigation Links */}
    <div className="">
      <h4 className="text-lg font-semibold font-PlusJakarta mb-3">Quick Links</h4>
      <ul className="space-y-2 text-sm font-Outfit text-gray-300">
        <li className="hover:text-white transition cursor-pointer">All Products</li>
        <li className="hover:text-white transition cursor-pointer">Men</li>
        <li className="hover:text-white transition cursor-pointer">Women</li>
      </ul>
    </div>

    {/* Contact and Socials */}
    <div>
      <h4 className="text-lg font-semibold font-PlusJakarta mb-3">Connect</h4>
      <p className="flex items-center gap-2 text-sm font-Outfit text-gray-300 mb-2">
        <IoLocationSharp className="text-lg" />
        64 Malelane, Arizona
      </p>


       <p className="flex items-center gap-2 text-sm font-Outfit text-gray-300 mb-2">+27 781402245</p>

      <div className="flex items-center gap-4 text-xl mt-4">
        <RiInstagramFill className="hover:text-orange-400 transition cursor-pointer" />
        <RiWhatsappFill className="hover:text-green-400 transition cursor-pointer" />
        <FaFacebook className="hover:text-blue-500 transition cursor-pointer" />
      </div>

      
    </div>
  </div>

  {/* Footer Bottom */}
  <div className="border-t border-neutral-700 mt-8 py-4 text-center text-sm text-gray-400 font-Outfit">
    © {new Date().getFullYear()} REDEEMED. All rights reserved. - Designed and Hosted by Ismael's IT Solutions
  </div>
</footer>


    </>
  );
};

export default Home;
