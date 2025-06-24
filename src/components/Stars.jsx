import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const Stars = ({ rating = 0 }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center mb-1 text-yellow-500">
      {[...Array(fullStars)].map((_, i) => (
        <FaStar key={"f" + i} />
      ))}
      {halfStar && <FaStarHalfAlt />}
      {[...Array(emptyStars)].map((_, i) => (
        <FaRegStar key={"e" + i} />
      ))}
      <span className="ml-2 text-sm text-neutral-600">({rating.toFixed(1)})</span>
    </div>
  );
};

export default Stars;
