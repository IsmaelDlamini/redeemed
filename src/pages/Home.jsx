import React from "react";
import { FaFire } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import heroSection from "../assets/group_3.jpg";

const Home = () => {
  return (
    <>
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

      <div className="mx-auto w-[1100px] flex items-center justify-between py-3 mt-4">
        <div className="flex items-center gap-x-4">
          <p className="font-Montserrat font-bold text-2xl">REDEEMED</p>

          <div className="font-Outfit flex items-center gap-4 text-base ">
            <p>ALL PRODUCTS</p> <p>MEN</p> <p>WOMEN</p>
          </div>
        </div>

        <div className="rounded-full bg-neutral-200 w-[300px] h-10 flex items-center px-4">
          <input
            type="text"
            placeholder="Search for product"
            className="w-full h-full bg-transparent outline-none text-neutral-900 font-Outfit placeholder:font-light"
          />
          <span className="text-neutral-500 text-2xl cursor-pointer">
            <CiSearch />
          </span>{" "}
          {/* Search icon */}
        </div>
      </div>

      <div className="w-screen h-[400px] mt-3 bg-neutral-900 relative ">
        <img
          src={heroSection}
          alt="Banner"
          className="w-full h-full object-cover"
        />

        <div class="absolute w-full h-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white [background-image:linear-gradient(to_right,rgba(0,0,0,0.98)_0%,rgba(0,0,0,0.9)_50%,rgba(0,0,0,0)_100%)] p-4 rounded">
          {/* <div className="flex flex-col items-center justify-center h-full">
            <h2 className="text-3xl font-bold mb-2">Exclusive Offers</h2>
            <p className="text-lg mb-4">
              Shop now and enjoy up to 50% off on selected items!
            </p>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition duration-300">
              Shop Now
            </button>
          </div> */}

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
    </>
  );
};

export default Home;
