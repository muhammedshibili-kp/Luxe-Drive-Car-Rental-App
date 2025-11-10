import React from 'react';
import { assets } from '../assets/asset';

const Banner = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 my-10">
      <div
        className="relative bg-cover bg-center text-white rounded-3xl overflow-hidden shadow-2xl filter brightness-105"
        style={{
          backgroundImage: `url(${assets.banner_car_image})`,
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30 "></div>

        {/* Content */}
        <div className="relative flex flex-col items-center lg:items-start justify-center text-center lg:text-left px-6 md:px-12 py-12 space-y-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold leading-snug drop-shadow-md">
              Do You Own a <span className="text-yellow-400">Luxury Car?</span>
            </h2>

            <p className="text-gray-200 text-sm md:text-base mt-2 leading-relaxed">
              Monetize your vehicle effortlessly by listing it on{' '}
              <span className="font-semibold text-yellow-400">CarRental</span>.
            </p>

            <p className="text-gray-400 text-xs md:text-sm mt-1 leading-relaxed">
              We take care of insurance, driver verification, and secure payments — 
              so you can earn passive income, stress-free.
            </p>

            <button className="mt-5 bg-yellow-400 text-black font-semibold px-6 py-2 rounded-full shadow-md hover:bg-yellow-500 hover:shadow-lg hover:scale-105 transition-all duration-300">
              List Your Car
            </button>
          </div>

          <img
            src={assets.banner_car_image}
            alt="Luxury Car"
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
