import React from "react";
import product_hoodie from "../assets/product_hoodie.png";
import { CiStar } from "react-icons/ci";

const Stars = () => {
  return (
    <div className="flex mb-1">
      <span className="text-black text-base">
        <CiStar />
      </span>
      <span className="text-black text-base">
        <CiStar />
      </span>
      <span className="text-black text-base">
        <CiStar />
      </span>
      <span className="text-black text-base">
        <CiStar />
      </span>
      <span className="text-black text-base">
        <CiStar />
      </span>
    </div>
  );
};

export default Stars;
