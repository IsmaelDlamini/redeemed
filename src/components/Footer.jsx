import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  return <>
  
  <footer className="bg-neutral-900 text-white mt-20">
        <div className="w-[1100px] mx-auto py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div className="">
            <h3 className="text-2xl font-bold font-Montserrat mb-4">
              REDEEMED
            </h3>
            <p className="text-sm font-Outfit text-gray-300">
              Wear your confidence with REDEEMED — bringing you quality, style,
              and unbeatable offers all across the country.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="">
            <h4 className="text-lg font-semibold font-PlusJakarta mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm font-Outfit text-gray-300">
              <li className="hover:text-white transition cursor-pointer">
                All Products
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Men
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Women
              </li>
            </ul>
          </div>

          {/* Contact and Socials */}
          <div>
            <h4 className="text-lg font-semibold font-PlusJakarta mb-3">
              Connect
            </h4>
            <p className="flex items-center gap-2 text-sm font-Outfit text-gray-300 mb-2">
              <IoLocationSharp className="text-lg" />
              64 Malelane, Arizona
            </p>

            <p className="flex items-center gap-2 text-sm font-Outfit text-gray-300 mb-2">
              +27 781402245
            </p>

            <div className="flex items-center gap-4 text-xl mt-4">
              <RiInstagramFill className="hover:text-orange-400 transition cursor-pointer" />
              <RiWhatsappFill className="hover:text-green-400 transition cursor-pointer" />
              <FaFacebook className="hover:text-blue-500 transition cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-neutral-700 mt-8 py-4 text-center text-sm text-gray-400 font-Outfit">
          © {new Date().getFullYear()} REDEEMED. All rights reserved. - Designed
          and Hosted by Ismael's IT Solutions
        </div>
      </footer>

  </>;
};

export default Footer;
