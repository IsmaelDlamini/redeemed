import React, { useState } from "react";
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
import { Link } from "react-router-dom";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        {/* Top bar */}
        <div className="w-full py-2 bg-neutral-900 text-white">
          <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center justify-between gap-2 px-4 md:px-0 text-xs md:text-base">
            <p className="flex items-center font-Outfit gap-1">
              <span>
                <IoLocationSharp />
              </span>
              64 Malelane, Arizona
            </p>
            <p className="flex items-center font-Outfit gap-1">
              <span className="text-orange-500">
                <FaFire />
              </span>
              Flash sale, limited time only 50% off
            </p>
            <p className="flex items-center gap-2 text-lg md:text-xl">
              <RiInstagramFill />
              <RiWhatsappFill />
              <FaFacebook />
            </p>
          </div>
        </div>

        {/* Main nav */}
        <div className="mx-auto w-full max-w-[1100px] flex flex-col md:flex-row items-center justify-between py-3 md:mt-4 md:pb-6 bg-white gap-4 px-4 md:px-0 relative">
          <div className="flex items-center gap-x-4 w-full md:w-auto justify-between md:justify-start">
            <Link to={"/"}>
              <img src={site_logo} alt="site logo" className="w-32 md:w-40" />
            </Link>
            {/* Desktop nav */}
            <div className="font-Outfit items-center gap-2 md:gap-4 text-sm md:text-base hidden md:flex">
              <p><Link to={"/products"}>ALL PRODUCTS</Link></p>
              <p>MEN</p>
              <p>WOMEN</p>
            </div>
            {/* Burger menu button for mobile */}
            <button
              className="md:hidden flex items-center ml-2 text-2xl text-neutral-900 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Open menu"
            >
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Search bar - hidden on small screens */}
          <div className="hidden md:flex rounded-full w-[300px] h-10 items-center px-4 bg-neutral-200">
            <input
              type="text"
              placeholder="Search for product..."
              className="w-full h-full bg-transparent outline-none text-neutral-900 font-Outfit placeholder:font-Outfit placeholder:font-extralight placeholder:text-neutral-800"
            />
            <span className="text-neutral-500 text-2xl cursor-pointer">
              <CiSearch />
            </span>
          </div>

          {/* Right icons */}
          <div className="hidden md:flex items-center gap-x-2 md:gap-x-4 w-full md:w-auto justify-between md:justify-end">
            <p className="flex items-center gap-1 text-neutral-900 font-Outfit font-light text-base md:text-lg cursor-pointer transition duration-300 hover:text-neutral-500">
              <FaRegUser /> Account
            </p>
            <Link to={"/cart"}>
              <p className="flex items-center gap-1 relative text-neutral-900 font-Outfit font-light text-base md:text-lg cursor-pointer transition duration-300 hover:text-neutral-500">
                <MdOutlineShoppingCart /> Cart
                <span className="absolute -top-1 left-2 bg-red-600 text-white text-[10px] font-Outfit font-light px-1 rounded-full">
                  0
                </span>
              </p>
            </Link>
            <p className="flex items-center gap-1 text-neutral-900 font-Outfit font-light text-base md:text-lg cursor-pointer transition duration-300 hover:text-neutral-500">
              <GrLocation /> Stores
            </p>
          </div>

          {/* Mobile menu overlay */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex md:hidden" onClick={() => setMobileMenuOpen(false)}>
              <div
                className="bg-white w-3/4 max-w-xs h-full shadow-lg p-6 flex flex-col gap-6 transform transition-transform duration-500 ease-in-out"
                style={{ transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)' }}
                onClick={e => e.stopPropagation()}
              >
                <button className="self-end mb-4 text-2xl text-neutral-900" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">&times;</button>
                <nav className="flex flex-col gap-4 font-Outfit text-lg">
                  <Link to="/products" onClick={() => setMobileMenuOpen(false)}>ALL PRODUCTS</Link>
                  <span>MEN</span>
                  <span>WOMEN</span>
                  <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2"><MdOutlineShoppingCart /> Cart</Link>
                  <span className="flex items-center gap-2"><FaRegUser /> Account</span>
                  <span className="flex items-center gap-2"><GrLocation /> Stores</span>
                </nav>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
