import React, { useState, useEffect, useRef } from "react";
import { IoLocationSharp } from "react-icons/io5";
import { FiTruck } from "react-icons/fi";
import { RiInstagramFill, RiWhatsappFill } from "react-icons/ri";
import { FaFacebook, FaRegUser, FaFire, FaMale, FaFemale } from "react-icons/fa";
import { useSiteSettings } from "../lib/siteSettings";
import site_logo from "../assets/site_logo.png";
import { CiSearch } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";
import { AiOutlineMail } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const menuSearchRef = useRef(null);

  const [cartCount, setCartCount] = useState(() => {
    const stored = localStorage.getItem("cart");
    if (!stored) return 0;
    try {
      const arr = JSON.parse(stored);
      return Array.isArray(arr) ? arr.reduce((sum, item) => sum + (item.quantity || 1), 0) : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    const updateCartCount = () => {
      const stored = localStorage.getItem("cart");
      if (!stored) return setCartCount(0);
      try {
        const arr = JSON.parse(stored);
        setCartCount(Array.isArray(arr) ? arr.reduce((sum, item) => sum + (item.quantity || 1), 0) : 0);
      } catch {
        setCartCount(0);
      }
    };
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("cartUpdated", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  // Lock body scrolling when mobile menu is open and focus search input
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => menuSearchRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const site = useSiteSettings();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      {/* --- Top Ribbon --- */}
      <div className="w-full bg-neutral-50 border-b border-neutral-200/60">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 md:px-6 text-xs md:text-sm h-9">
          <div className="hidden md:flex items-center gap-2 text-neutral-500">
            <FiTruck className="text-sm text-orange-500" />
            <span className="font-medium">{site.deliveryMessage}</span>
          </div>

          <div className="flex items-center gap-2 text-neutral-700 font-medium">
            <FaFire className="text-orange-500 text-sm" />
            <span>Redeemed Empire Store</span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-neutral-500">
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-800 transition">
              <RiInstagramFill className="text-lg" />
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-800 transition">
              <RiWhatsappFill className="text-lg" />
            </a>
            <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-800 transition">
              <FaFacebook className="text-lg" />
            </a>
          </div>
        </div>
      </div>

      {/* --- Main Nav --- */}
      <div className="mx-auto w-full max-w-[1200px] flex flex-col md:flex-row items-center justify-between py-4 md:py-6 px-4 md:px-6 gap-4 relative">
        {/* Left - Logo & Nav */}
        <div className="flex items-center justify-between w-full md:w-auto gap-6">
          <Link to="/">
            <img src={site_logo} alt="site logo" className="w-36 md:w-40 transition-all hover:opacity-90" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm md:text-base font-medium text-neutral-700">
            <Link to="/products" className="hover:text-black transition">All Products</Link>
            <Link to="/products?gender=men" className="hover:text-black transition">Men</Link>
            <Link to="/products?gender=women" className="hover:text-black transition">Women</Link>
          </nav>

          {/* Mobile icons */}
          <div className="flex items-center md:hidden gap-3">
            {/* Cart */}
            <Link to="/cart" className="relative text-2xl text-neutral-900">
              <MdOutlineShoppingCart />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] px-1 rounded-full min-w-[16px] text-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {/* Search */}
            <button
              className="text-3xl text-neutral-900"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              aria-label="Open search"
            >
              <CiSearch />
            </button>
            {/* Burger (toggle) */}
            <button
              className="text-2xl text-neutral-900"
              onClick={() => setMobileMenuOpen((s) => !s)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg width="26" height="26" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>

        {/* --- Search Bar (Desktop, unchanged) --- */}
        <div className="hidden md:flex items-center w-full max-w-[320px] h-11 px-2 pr-0 bg-white rounded-full shadow-sm border border-neutral-200">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const q = searchTerm.trim();
                if (q.length > 0) navigate(`/products?search=${encodeURIComponent(q)}`);
              }
            }}
            placeholder="Search products, categories, brands..."
            className="flex-1 h-full px-4 text-sm bg-transparent outline-none text-neutral-800 placeholder:text-neutral-400"
          />
          <button
            aria-label="Search"
            onClick={() => {
              const q = searchTerm.trim();
              if (q.length > 0) navigate(`/products?search=${encodeURIComponent(q)}`);
            }}
            className="ml-2 mr-1 inline-flex items-center justify-center w-9 h-9 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 transition"
          >
            <CiSearch className="text-lg" />
          </button>
        </div>

        {/* Right - Desktop Icons */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/account" className="flex items-center gap-2 text-neutral-700 hover:text-black transition">
            <FaRegUser /> Account
          </Link>
          <Link to="/cart" className="relative flex items-center gap-2 text-neutral-700 hover:text-black transition">
            <MdOutlineShoppingCart /> Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 left-6 bg-red-600 text-white text-[10px] px-1 rounded-full min-w-[16px] text-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/contact">
            <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-neutral-800 transition">
              <AiOutlineMail /> Contact
            </button>
          </Link>
        </div>
      </div>

      {/* --- Mobile Search Dropdown --- */}
      {mobileSearchOpen && (
        <div className="md:hidden w-full bg-white border-t border-neutral-200 px-4 py-3 animate-slide-down">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="flex-1 px-4 py-2 border rounded-lg outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const q = searchTerm.trim();
                  if (q.length > 0) navigate(`/products?search=${encodeURIComponent(q)}`);
                  setMobileSearchOpen(false);
                }
              }}
            />
            <button
              className="px-4 py-2 bg-black text-white rounded-lg"
              onClick={() => {
                const q = searchTerm.trim();
                if (q.length > 0) navigate(`/products?search=${encodeURIComponent(q)}`);
                setMobileSearchOpen(false);
              }}
            >
              Go
            </button>
          </div>
        </div>
      )}

      {/* --- Mobile Menu Slide-in --- */}
      {mobileMenuOpen && (
        <div className="fixed h-screen inset-0 z-50 bg-black/40 md:hidden" onClick={() => setMobileMenuOpen(false)} role="dialog" aria-modal="true">
          <div
            className="absolute top-0 right-0 w-3/4 max-w-xs h-full bg-white shadow-xl p-4 transform transition-transform duration-300 ease-in-out"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-lg font-semibold">Menu</div>
              <button className="text-2xl" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">×</button>
            </div>

            <div className="mb-4">
              <input ref={menuSearchRef} type="search" placeholder="Search products" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full px-3 py-2 border rounded" onKeyDown={(e) => { if (e.key === 'Enter') { const q = searchTerm.trim(); if (q.length) navigate(`/products?search=${encodeURIComponent(q)}`); setMobileMenuOpen(false); } }} />
            </div>

            <nav className="flex flex-col gap-4 text-lg font-medium text-neutral-700">
              <Link to="/products" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 border-b border-neutral-100">
                <MdOutlineShoppingCart /> All Products
              </Link>
              <Link to="/products?gender=men" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 border-b border-neutral-100">
                <FaMale /> Men
              </Link>
              <Link to="/products?gender=women" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 border-b border-neutral-100">
                <FaFemale /> Women
              </Link>
              <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 border-b border-neutral-100">
                <FaRegUser /> Account
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2">
                <AiOutlineMail /> Contact Us
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
