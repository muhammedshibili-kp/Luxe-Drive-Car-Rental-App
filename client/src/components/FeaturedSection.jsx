import React from "react";
import Title from "./Title";
import CarCard from "./CarCard";
import { useNavigate } from "react-router-dom";
import { UseAppContext } from "../context/AppContext";

const FeaturedSection = () => {
const navigate = useNavigate()
const {cars} = UseAppContext()
    
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <Title
          title="Featured Vehicles"
          subtitle="Choose from a wide range of cars that fit your style and budget. Experience the freedom of the open road with our reliable and efficient rental service."
        />

        {/* Car Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {cars.slice(0, 6).map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>

        {/* Explore Button */}
        <div className="flex justify-center mt-12">
          <button
          onClick={() => {navigate('/cars'); scrollTo(0,0)}}
            className="relative inline-block px-8 py-3 text-lg font-semibold text-white bg-black rounded-full overflow-hidden group transition-all duration-500"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-gray-800 to-black opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
            <span className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" >
              Explore Other Cars →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
