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
  // Get cart count from localStorage
  const [cartCount, setCartCount] = useState(() => {
    const stored = localStorage.getItem('cart');
    if (!stored) return 0;
    try {
      const arr = JSON.parse(stored);
      return Array.isArray(arr) ? arr.reduce((sum, item) => sum + (item.quantity || 1), 0) : 0;
    } catch {
      return 0;
    }
  });


  // Listen for cart changes in localStorage (from other tabs/pages) and in this tab (custom event)
  React.useEffect(() => {
    const updateCartCount = () => {
      const stored = localStorage.getItem('cart');
      if (!stored) return setCartCount(0);
      try {
        const arr = JSON.parse(stored);
        setCartCount(Array.isArray(arr) ? arr.reduce((sum, item) => sum + (item.quantity || 1), 0) : 0);
      } catch {
        setCartCount(0);
      }
    };
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);
    updateCartCount();
    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  // Also update cart count when Header mounts (in case cart changed in this tab)
  React.useEffect(() => {
    const stored = localStorage.getItem('cart');
    if (!stored) return setCartCount(0);
    try {
      const arr = JSON.parse(stored);
      setCartCount(Array.isArray(arr) ? arr.reduce((sum, item) => sum + (item.quantity || 1), 0) : 0);
    } catch {
      setCartCount(0);
    }
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        {/* Top bar */}
        <div className="w-full py-2 text-white bg-neutral-900">
          <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-center justify-between gap-2 px-4 md:px-0 text-xs md:text-base">
            <p className="items-center hidden gap-1 md:flex font-Outfit">
              <span>
                <IoLocationSharp />
              </span>
              64 Malelane, Arizona
            </p>
            <p className="flex items-center gap-1 font-Outfit">
              <span className="text-orange-500">
                <FaFire />
              </span>
              Flash sale, limited time only 50% off
            </p>
            <p className="items-center hidden gap-2 text-lg md:flex md:text-xl">
              <RiInstagramFill />
              <RiWhatsappFill />
              <FaFacebook />
            </p>
          </div>
        </div>

        {/* Main nav */}
        <div className="mx-auto w-full max-w-[1100px] flex flex-col md:flex-row items-center justify-between py-5 md:mt-4 md:pb-6 bg-white gap-4 px-4 md:px-0 relative min-h-[72px] md:min-h-0">
          <div className="flex items-center justify-between w-full gap-x-4 md:w-auto md:justify-start">
            <Link to={"/"}>
              <img src={site_logo} alt="site logo" className="w-40 md:w-52 transition-all duration-200" />
            </Link>
            {/* Desktop nav */}
            <div className="items-center hidden gap-2 text-sm font-Outfit md:gap-4 md:text-base md:flex">
              <p><Link to={"/products"}>ALL PRODUCTS</Link></p>
              <p>MEN</p>
              <p>WOMEN</p>
            </div>
            {/* Mobile: Cart icon next to burger menu */}
            <div className="flex items-center md:hidden gap-2">
              <Link to={"/cart"}>
                <span className="relative flex items-center text-2xl text-neutral-900">
                  <MdOutlineShoppingCart />
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-Outfit font-light px-1 rounded-full min-w-[16px] text-center">
                    {cartCount}
                  </span>
                </span>
              </Link>
              <button
                className="flex items-center ml-2 text-2xl md:hidden text-neutral-900 focus:outline-none"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Open menu"
              >
                <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Search bar - hidden on small screens */}
          <div className="hidden md:flex rounded-full w-[300px] h-10 items-center px-4 bg-neutral-200">
            <input
              type="text"
              placeholder="Search for product..."
              className="w-full h-full bg-transparent outline-none text-neutral-900 font-Outfit placeholder:font-Outfit placeholder:font-extralight placeholder:text-neutral-800"
            />
            <span className="text-2xl cursor-pointer text-neutral-500">
              <CiSearch />
            </span>
          </div>

          {/* Right icons */}
          <div className="items-center justify-between hidden w-full md:flex gap-x-2 md:gap-x-4 md:w-auto md:justify-end">
            <Link to={"/account"}><p className="flex items-center gap-1 text-base font-light transition duration-300 cursor-pointer text-neutral-900 font-Outfit md:text-lg hover:text-neutral-500">
              <FaRegUser /> Account
            </p></Link>
            <Link to={"/cart"}>
              <p className="relative flex items-center gap-1 text-base font-light transition duration-300 cursor-pointer text-neutral-900 font-Outfit md:text-lg hover:text-neutral-500">
                <MdOutlineShoppingCart /> Cart
                <span className="absolute -top-1 left-2 bg-red-600 text-white text-[10px] font-Outfit font-light px-1 rounded-full min-w-[16px] text-center">
                  {cartCount}
                </span>
              </p>
            </Link>
            <p className="flex items-center gap-1 text-base font-light transition duration-300 cursor-pointer text-neutral-900 font-Outfit md:text-lg hover:text-neutral-500">
              <GrLocation /> Stores
            </p>
          </div>

          {/* Mobile menu overlay */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 flex bg-black bg-opacity-40 md:hidden" onClick={() => setMobileMenuOpen(false)}>
              <div
                className="flex flex-col w-3/4 h-full max-w-xs gap-6 p-6 transition-transform duration-500 ease-in-out transform bg-white shadow-lg"
                style={{ transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)' }}
                onClick={e => e.stopPropagation()}
              >
                <button className="self-end mb-4 text-2xl text-neutral-900" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">&times;</button>
                <nav className="flex flex-col gap-4 text-lg font-Outfit">
                  <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2"><MdOutlineShoppingCart />All products</Link>
                  <span className="flex items-center gap-2"><GrLocation />Men</span>
                  <span className="flex items-center gap-2"><FaRegUser />Women</span>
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
