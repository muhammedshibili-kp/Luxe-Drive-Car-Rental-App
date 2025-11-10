import React, { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  CheckCircle2,
  XCircle,
  CreditCard,
} from "lucide-react";
import { UseAppContext } from "../context/AppContext";
import toast from "react-hot-toast";


const Mybookings = () => {
  const [bookings, setBooking] = useState([]);
  const {axios,user,currency} = UseAppContext()
 

  const fetchMyBooking = async () => {
    try {
      const {data} =await axios.get('/api/bookings/user')
      if (data.success) {
        setBooking(data.bookings)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
    
  };

  useEffect(() => {
   user && fetchMyBooking();
  }, [user]);

  return (
    <div className="bg-gray-50 min-h-screen px-6 md:px-16 lg:px-24 xl:px-32 py-12">
      {/* Heading and Subheading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-2">
        My Bookings
      </h2>
      <p className="text-lg md:text-xl text-gray-600 tracking-wide italic">
        View and manage all your car bookings
      </p>

      <div className="grid gap-8 mt-10">
        {bookings.map((booking, index) => (
          <div
            key={booking._id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center p-6 gap-6 border border-gray-100"
          >
            {/* Car Info Section */}
            <div className="flex items-start gap-6 w-full md:w-1/3">
              <img
                src={booking.car.image}
                alt={booking.car.model}
                className="w-32 h-24 object-cover rounded-xl shadow-sm"
              />
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {booking.car.brand} {booking.car.model}
                </p>
                <p className="text-sm text-gray-500">
                  {booking.car.year} • {booking.car.category} • {booking.car.location}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  {booking.status === "Confirmed" ? (
                    <span className="flex items-center gap-1 bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full font-medium">
                      <CheckCircle2 size={14} /> {booking.status}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full font-medium">
                      <XCircle size={14} /> {booking.status}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Booking Details Section */}
            <div className="flex flex-col gap-4 w-full md:w-1/3 text-gray-700">
              <div className="flex items-center justify-between border-b pb-2">
                <div className="flex items-center gap-2">
                  
                  <p className="text-sm font-medium text-gray-600">
                    Booking #{index + 1}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-blue-500" />
                <div>
                  <p className="text-sm text-gray-500">Rental Period</p>
                  <p className="text-sm font-semibold">
                    {booking.pickupDate.split("T")[0]} → {booking.dropofDate.split("T")[0]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-rose-500" />
                <div>
                  <p className="text-sm text-gray-500">Pick-up Location</p>
                  <p className="text-sm font-semibold">{booking.car.location}</p>
                </div>
              </div>
            </div>

            {/* Price Section */}
            <div className="w-full md:w-1/4 flex flex-col items-start md:items-end text-right">
              <div className="flex items-center gap-2 text-gray-600 mb-1">
                <CreditCard size={18} />
                <p className="text-sm font-medium">Total Price</p>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 ">
                {currency}
                {booking.price}
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Booked on {booking.createdAt.split("T")[0]}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mybookings;
