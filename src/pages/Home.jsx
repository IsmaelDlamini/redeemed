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

  return (
    <>
      <Header />


      <div className="bg-white">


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

      <div className="w-[1100px] mx-auto mt-20">
        <h2 className="text-2xl font-normal mb-16 text-center font-Raleway">
          SHOP BY CATEGORY
          <span className="block h-[2px] w-[10%] bg-black mt-2 mx-auto"></span>
        </h2>

        <div className="w-full grid grid-cols-3 gap-4 ">
          <div className="bg-neutral-200 h-[30rem] flex items-center justify-center relative">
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

          <div className="bg-neutral-200 h-[30rem] flex items-center justify-center relative ">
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

          <div className="bg-neutral-200 h-[30rem] flex items-center justify-center relative">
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
        <div className="w-[1000px] mx-auto ">
          <h2 className="text-2xl font-normal text-center font-Raleway">
            FEATURED PRODUCTS
            <span className="block h-[2px] w-[10%] bg-black mt-2 mx-auto"></span>
          </h2>

          <p className="text-base font-PlusJakarta font-thin text-center mb-15 w-[90%] mx-auto mt-10">
            Discover our exclusive collection of featured products that are
            trending this season. From stylish apparel to trendy accessories, we
            have something for everyone. Shop now and elevate your fashion game!
          </p>

          <div className="grid grid-cols-4 gap-4">
            {products.map((product) => (
              <Link to={`/product/${product.id}`}><div key={product.id} className="p-1 rounded-xl relative" onClick={() => window.scrollTo(0, 0)}>
                <div className="absolute top-4 right-4 z-10 border border-neutral-300 rounded-full p-2 bg-white hover:bg-neutral-100 transition duration-300">
                  <CiHeart className="text-xl" />
                </div>

                <div className="bg-neutral-100 py-10 mb-4 px-3 rounded-xl  hover:shadow-md cursor-pointer transition-shadow duration-300">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-60 object-contain rounded-xl"
                  />
                </div>

                <h3 className="text-balance text-base line-clamp-2 font-semibold font-Raleway mb-1 text-neutral-800">
                  {product.name}
                </h3>

                <p className="text-sm font-Raleway font-normal mb-2">
                  {product.price}
                </p>

                <div className="flex items-center text-sm">
                 <Stars rating={product.rating.average} />
                </div>
              </div></Link>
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
              <div key={index} className="bg-white p-6">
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
