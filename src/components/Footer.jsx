import React from "react";
import { IoLocationSharp } from "react-icons/io5";
import { RiInstagramFill } from "react-icons/ri";
import { RiWhatsappFill } from "react-icons/ri";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <footer className="mt-20 text-white bg-neutral-900">
        <div className="w-full max-w-[1100px] mx-auto py-12 px-4 md:px-0 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div className="text-center md:text-left">
            <h3 className="mb-4 text-2xl font-bold font-Montserrat">
              REDEEMED
            </h3>
            <p className="text-sm text-gray-300 font-Outfit">
              Wear your confidence with REDEEMED — bringing you quality, style,
              and unbeatable offers all across the country.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="text-center md:text-left">
            <h4 className="mb-3 text-lg font-semibold font-PlusJakarta">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-300 font-Outfit">
              <li className="transition cursor-pointer hover:text-white">
                All Products
              </li>
              <li className="transition cursor-pointer hover:text-white">
                Men
              </li>
              <li className="transition cursor-pointer hover:text-white">
                Women
              </li>
            </ul>
          </div>

          {/* Contact and Socials */}
          <div className="text-center md:text-left">
            <h4 className="mb-3 text-lg font-semibold font-PlusJakarta">
              Connect
            </h4>
            <p className="flex items-center justify-center gap-2 mb-2 text-sm text-gray-300 md:justify-start font-Outfit">
              <IoLocationSharp className="text-lg" />
              64 Malelane, Arizona
            </p>

            <p className="flex items-center justify-center gap-2 mb-2 text-sm text-gray-300 md:justify-start font-Outfit">
              +27 781402245
            </p>

            <div className="flex items-center justify-center gap-4 mt-4 text-xl md:justify-start">
              <RiInstagramFill className="transition cursor-pointer hover:text-orange-400" />
              <RiWhatsappFill className="transition cursor-pointer hover:text-green-400" />
              <FaFacebook className="transition cursor-pointer hover:text-blue-500" />
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="px-2 py-4 mt-8 text-sm text-center text-gray-400 border-t border-neutral-700 font-Outfit">
          © {new Date().getFullYear()} REDEEMED. All rights reserved. - Designed
          and Hosted by Ismael's IT Solutions
        </div>
      </footer>
    </>
  );
};

export default Footer;
