import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import { User, Droplet, Settings, MapPin, Check, ArrowLeft } from "lucide-react";
import { UseAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const CarDetails = () => {
  const { id } = useParams();
  const {cars,axios,pickupDate,setPickupDate,dropofDate,setDropofDate} = UseAppContext()
  const [car, setCar] = useState(null);
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY;

  useEffect(() => {
    setCar(cars.find((car) => car._id === id));
  }, [id,cars]);

  const handleSubmit = async(e) => {
   e.preventDefault();
   try {
    const {data} = await axios.post('/api/bookings/create' , {car: id,pickupDate,dropofDate})
    if (data.success) {
      toast.success(data.message)
      navigate('/my-bookings')
    }else{
      toast.error(data.message)
    }
   } catch (error) {
    toast.error(error.message)
   }
  }

  return car ? (
    <div className="min-h-screen bg-gray-100 text-gray-800 px-6 md:px-16 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-gray-300 shadow-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-medium text-sm tracking-wide">Back to Cars</span>
      </button>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Section: Image + Details */}
        <div className="lg:col-span-2 space-y-10">
          {/* Car Image */}
          <div className="rounded-3xl overflow-hidden shadow-xl relative bg-gray-200">
            <img
              src={car.image}
              alt={car.model}
              className="w-full h-[420px] object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 via-transparent to-transparent text-white p-6">
              <h1 className="text-4xl font-bold">
                {car.brand} {car.model}
              </h1>
              <p className="text-gray-300 text-sm mt-1">
                {car.category} • {car.year}
              </p>
            </div>
          </div>

          {/* Car Specifications */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: <User />, label: `${car.seating_capacity} Seats` },
              { icon: <Droplet />, label: car.fuel_type },
              { icon: <Settings />, label: car.transmission },
              { icon: <MapPin />, label: car.location },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-white border border-gray-200 shadow-sm rounded-xl p-4 hover:shadow-md transition"
              >
                <div className="text-blue-500">{item.icon}</div>
                <span className="text-gray-700 text-sm font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
            <h2 className="text-2xl font-semibold mb-3 text-gray-900">
              Description
            </h2>
            <p className="text-gray-600 leading-relaxed">{car.description}</p>
          </div>

          {/* Features */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6">
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">
              Features
            </h2>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "360 Camera",
                "Bluetooth",
                "GPS",
                "Heated Seats",
                "Rear Camera",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-gray-700">
                  <Check className="w-4 h-4 text-green-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Section: Booking Form */}
        <div className="sticky top-24 bg-white border border-gray-200 shadow-lg rounded-2xl p-8 space-y-6 h-fit">
          <div>
            <p className="text-3xl font-bold text-gray-900">
              {currency} {car.pricePerDay}
              <span className="text-sm font-normal text-gray-500 ml-1">
                / day
              </span>
            </p>
          </div>

          <hr className="border-gray-200" />

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="pickup-date"
                className="block text-sm font-semibold text-gray-700 mb-1"
              >
                Pick-Up Date
              </label>
              <input
                type="date"
                id="pickup-date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                required
                min={new Date().toISOString().split("T")[0]}
                className="w-full border border-gray-300 bg-gray-50 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="dropof-date"
                className="block text-sm font-semibold text-gray-700 mb-1"
              >
                Drop-Off Date
              </label>
              <input
                type="date"
                id="dropof-date"
                value={dropofDate}
                onChange={(e) => setDropofDate(e.target.value)}
                required
                className="w-full border border-gray-300 bg-gray-50 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-base font-medium shadow-md shadow-blue-500/20 transition"
            >
              Reserve Now
            </button>
          </form>

          {/* Info Section */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 text-center">
              Instant confirmation • No credit card required
            </p>

            <div className="flex items-center justify-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium py-2 px-3 rounded-lg">
              
             
              <span>ID proof must be presented during pickup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Loader />
  );
};

export default CarDetails;
