import React, { useEffect, useState } from "react";
import Title from "../../components/ownerComponents/Title";
import { UseAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageBooking = () => {
  const { axios, currency } = UseAppContext();
  const [bookings, setBookings] = useState([]);

  const fetchOwnerBookings = async () => {
    try {
      const { data } = await axios.get("/api/bookings/owner");
      data.success ? setBookings(data.bookings) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post("/api/bookings/change-status", {
        bookingId,
        status,
      });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-100 text-gray-800 px-2 sm:px-4 md:px-6 lg:px-8 xl:px-10 py-4 sm:py-6 overflow-x-hidden transition-all duration-300 ease-in-out">
      {/* Page Title */}
      <Title
        title="Manage Bookings"
        subtitle="View and manage all bookings easily from one place."
      />

      {/* Table Container */}
      <div className="mt-4 sm:mt-6 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Make table scroll smoothly if sidebar compresses space */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          <table className="min-w-full text-gray-700 border-collapse text-[10px] sm:text-xs md:text-sm lg:text-base">
            <thead className="bg-gray-900 text-gray-100">
              <tr className="uppercase tracking-wider">
                <th className="py-2 px-2 sm:px-4 text-left font-semibold">
                  Car
                </th>
                <th className="hidden sm:table-cell py-2 px-2 sm:px-4 text-left font-semibold">
                  Range
                </th>
                <th className="py-2 px-2 sm:px-4 text-left font-semibold">
                  Total
                </th>
                <th className="hidden md:table-cell py-2 px-2 sm:px-4 text-left font-semibold">
                  Payment
                </th>
                <th className="py-2 px-2 sm:px-4 text-center font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-200"
                >
                  {/* Car Info */}
                  <td className="py-3 px-2 sm:px-4 flex items-center gap-2 sm:gap-3">
                    <img
                      src={booking.car.image}
                      alt=""
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-md object-cover shadow-sm border border-gray-200"
                    />
                    <p className="font-semibold text-gray-900 truncate max-w-[70px] sm:max-w-[120px] md:max-w-[150px]">
                      {booking.car.brand} {booking.car.model}
                    </p>
                  </td>

                  {/* Range */}
                  <td className="hidden sm:table-cell py-3 px-2 sm:px-4 text-gray-600 font-medium">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-0 sm:gap-1">
                      <span>{booking.pickupDate.split("T")[0]}</span>
                      <span className="hidden sm:inline text-gray-400">→</span>
                      <span>{booking.dropofDate.split("T")[0]}</span>
                    </div>
                  </td>

                  {/* Total */}
                  <td className="py-3 px-2 sm:px-4 font-semibold text-gray-900 whitespace-nowrap">
                    {currency} {booking.price}
                  </td>

                  {/* Payment */}
                  <td className="hidden md:table-cell py-3 px-2 sm:px-4 whitespace-nowrap">
                    <span className="inline-block bg-gray-100 text-gray-800 text-[9px] sm:text-xs px-2 py-1 rounded-full border border-gray-200 shadow-sm">
                      Offline
                    </span>
                  </td>

                  {/* Action */}
                  <td className="py-3 px-2 sm:px-4 text-center whitespace-nowrap">
                    {booking.status === "Pending" ? (
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          changeBookingStatus(booking._id, e.target.value)
                        }
                        className="bg-white border border-gray-300 rounded-md text-[9px] sm:text-xs px-2 py-1 shadow-sm focus:ring-2 focus:ring-gray-600 transition cursor-pointer"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Confirmed">Confirmed</option>
                      </select>
                    ) : (
                      <span
                        className={`${
                          booking.status === "Confirmed"
                            ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                            : "bg-rose-100 text-rose-700 border border-rose-200"
                        } inline-block px-2 py-1 rounded-full text-[9px] sm:text-xs font-semibold shadow-sm`}
                      >
                        {booking.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageBooking;
