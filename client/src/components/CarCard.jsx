import React from "react";
import { User, Droplet, Settings, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CarCard = ({ car }) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const navigate = useNavigate();

  return (
    <div
      onClick={() => { navigate(`/car-details/${car._id}`); scrollTo(0, 0); }}
      className="bg-gray-100 rounded-xl shadow-md overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl group cursor-pointer"
    >
      {/* Car Image */}
      <div className="relative overflow-hidden rounded-t-xl">
        <img
          src={car.image}
          alt={car.model}
          className="w-full h-48 md:h-56 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {car.isAvailable && (
          <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            Available Now
          </span>
        )}
      </div>

      {/* Price */}
      <div className="flex items-center justify-start px-4 mt-4">
        <span className="text-xl font-bold text-gray-800">
          {currency}
          {car.pricePerDay}
          <span className="text-sm text-gray-500 font-normal"> / day</span>
        </span>
      </div>

      {/* Car Info */}
      <div className="px-4 py-3">
        <h3 className="font-semibold text-lg text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
          {car.brand} {car.model}
        </h3>
        <p className="text-sm text-gray-500">
          {car.category} - {car.year}
        </p>

        {/* Specs with Icons */}
        <div className="flex flex-wrap justify-between mt-3 text-gray-700 text-sm gap-4">
          <div className="flex items-center gap-1">
            <User size={16} className="text-gray-500" />
            <span>{car.seating_capacity} seats</span>
          </div>
          <div className="flex items-center gap-1">
            <Droplet size={16} className="text-gray-500" />
            <span>{car.fuel_type}</span>
          </div>
          <div className="flex items-center gap-1">
            <Settings size={16} className="text-gray-500" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={16} className="text-gray-500" />
            <span>{car.location}</span>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Border */}
      <div className="h-[2px] w-0 bg-gray-800 group-hover:w-full transition-all duration-500"></div>
    </div>
  );
};

export default CarCard;
