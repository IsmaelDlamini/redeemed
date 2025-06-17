import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import site_logo from "../assets/site_logo.png";
import { CiSearch } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import { GrLocation } from "react-icons/gr";
import { FaFire } from "react-icons/fa";

const Header = () => {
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
            <img src={site_logo} alt="site logo" className="w-40" />

            <div className="font-Outfit flex items-center gap-4 text-base ">
              <p>ALL PRODUCTS</p> <p>MEN</p> <p>WOMEN</p>
            </div>
          </div>

          <div className="rounded-full w-[300px] h-10 flex items-center px-4 bg-neutral-200 ">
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

          <div className="flex items-center gap-x-4">
            <p className="flex items-center gap-1 text-neutral-900 font-Outfit font-light text-lg cursor-pointer transition duration-300 hover:text-neutral-500">
              <FaRegUser /> Account
            </p>

            <p className="flex items-center gap-1 relative text-neutral-900 font-Outfit font-light text-lg cursor-pointer transition duration-300 hover:text-neutral-500">
              <MdOutlineShoppingCart /> Cart
              <span className="absolute -top-1 left-2 bg-red-600 text-white text-[10px] font-Outfit font-light px-1 rounded-full">
                0
              </span>
            </p>

            <p className="flex items-center gap-1 text-neutral-900 font-Outfit font-light text-lg cursor-pointer transition duration-300 hover:text-neutral-500">
              <GrLocation /> Stores
            </p>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
