import React from "react";
import { Link } from "react-router-dom";
import { RiInstagramFill } from "react-icons/ri";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";
import { useSiteSettings } from "../lib/siteSettings";

const Footer = () => {
  const site = useSiteSettings();

  return (
    <>
      <footer className="mt-20 text-neutral-900 bg-gradient-to-tr from-white to-slate-50 border-t">
        <div className="w-full max-w-[1200px] mx-auto py-12 px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & About */}
          <div className="space-y-3">
            <h3 className="text-2xl font-bold">REDEEMED</h3>
            <p className="text-sm text-neutral-600">Wear your confidence with REDEEMED — quality, style, and unbeatable offers crafted locally.</p>
            <div className="flex items-center gap-3 mt-3">
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-700 hover:text-orange-500 transition">
                <RiInstagramFill />
              </a>
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-700 hover:text-green-500 transition">
                <RiWhatsappFill />
              </a>
              <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-700 hover:text-blue-600 transition">
                <FaFacebook />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              <li><Link to="/products" className="hover:text-neutral-900">All Products</Link></li>
              <li><Link to="/products?gender=men" className="hover:text-neutral-900">Men</Link></li>
              <li><Link to="/products?gender=women" className="hover:text-neutral-900">Women</Link></li>
              <li><Link to="/cart" className="hover:text-neutral-900">Cart</Link></li>
            </ul>

            <div className="mt-4">
              <h5 className="text-sm font-semibold">Legal</h5>
              <ul className="mt-2 space-y-1 text-sm text-neutral-700">
                <li><Link to="/privacy" className="hover:text-neutral-900">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-neutral-900">Terms & Conditions</Link></li>
                <li><Link to="/contact" className="hover:text-neutral-900">Returns & FAQ</Link></li>
              </ul>
            </div>
          </div>

          {/* Customer Care & Contact */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold">Customer Care</h4>
            <ul className="mt-2 space-y-2 text-sm text-neutral-700">
              <li><Link to="/contact" className="hover:text-neutral-900">Contact Us</Link></li>
              <li><Link to="/checkout" className="hover:text-neutral-900">Checkout</Link></li>
              <li><Link to="/order-summary" className="hover:text-neutral-900">Order Status</Link></li>
            </ul>

            <div className="mt-3 text-sm text-neutral-700">
              <div>Phone: <a href={`tel:${site.phone}`} className="underline">{site.phone}</a></div>
              <div>Email: <a href={`mailto:${site.email}`} className="underline">{site.email}</a></div>
            </div>
          </div>
        </div>

        <div className="w-full bg-neutral-100">
          <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-neutral-600 gap-3">
            <div>© {new Date().getFullYear()} REDEEMED. All rights reserved.</div>
            <div className="flex items-center gap-4 text-sm">
              <Link to="/privacy" className="hover:underline">Privacy</Link>
              <Link to="/terms" className="hover:underline">Terms</Link>
            </div>
            <div className="mt-2 md:mt-0">Designed & Hosted by Ismael's IT Solutions</div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
