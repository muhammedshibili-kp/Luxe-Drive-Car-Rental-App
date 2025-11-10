import React, { useEffect, useState } from "react";
import { Eye, EyeOff, Trash2 } from "lucide-react";
import Title from "../../components/ownerComponents/Title";
import { UseAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ManageCars = () => {
  const { currency, axios, isOwner } = UseAppContext();
  const [car, setCar] = useState([]);

  const fetchOwnerCars = async () => {
    try {
      const { data } = await axios.get("/api/owner/cars");
      if (data.success) setCar(data.cars);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post("/api/owner/toggle-cars", { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerCars();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteCar = async (carId) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this car?"
      );
      if (!confirmDelete) return;
      const { data } = await axios.post("/api/owner/delete-cars", { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerCars();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isOwner) fetchOwnerCars();
  }, [isOwner]);

  return (
    <div className="px-3 sm:px-6 lg:px-10 pt-6 md:pt-10 w-full max-w-6xl mx-auto">
      <Title
        title="Manage Cars"
        subtitle="View, update, or remove your listed cars with ease."
      />

      {/* Table Container */}
      <div className="mt-5 w-full bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <table className="w-full text-gray-700 border-collapse">
          <thead className="bg-gray-900 text-white text-xs sm:text-sm uppercase">
            <tr>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">Car</th>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left hidden md:table-cell">
                Category
              </th>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">Price</th>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left hidden md:table-cell">
                Status
              </th>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {car.map((car, i) => (
              <tr
                key={i}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150 text-xs sm:text-sm"
              >
                {/* Car Info */}
                <td className="px-2 sm:px-4 py-2 flex items-center gap-2 sm:gap-3 min-w-[140px]">
                  <img
                    src={car.image}
                    alt=""
                    className="w-10 h-8 sm:w-14 sm:h-10 object-cover rounded-md border border-gray-200"
                  />
                  <div className="leading-tight">
                    <p className="font-semibold text-gray-900 text-xs sm:text-sm truncate">
                      {car.brand} {car.model}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500">
                      {car.seating_capacity} Seats • {car.transmission}
                    </p>
                  </div>
                </td>

                {/* Category */}
                <td className="px-2 sm:px-4 py-2 hidden md:table-cell text-gray-600">
                  {car.category}
                </td>

                {/* Price */}
                <td className="px-2 sm:px-4 py-2 font-semibold text-gray-900">
                  {currency}
                  {car.pricePerDay}
                  <span className="text-[10px] text-gray-400 ml-1">/day</span>
                </td>

                {/* Status */}
                <td className="px-2 sm:px-4 py-2 hidden md:table-cell">
                  <span
                    className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium border ${
                      car.isAvailable
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {car.isAvailable ? "Available" : "Unavailable"}
                  </span>
                </td>

                {/* Action */}
                <td className="px-2 sm:px-4 py-2 text-center">
                  <div className="flex justify-center items-center gap-1 sm:gap-3">
                    <button
                      onClick={() => toggleAvailability(car._id)}
                      className="p-1.5 sm:p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                      title="Toggle Availability"
                    >
                      {car.isAvailable ? (
                        <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                      ) : (
                        <EyeOff className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                      )}
                    </button>
                    <button
                      onClick={() => deleteCar(car._id)}
                      className="p-1.5 sm:p-2 bg-rose-50 hover:bg-rose-100 rounded-lg transition"
                      title="Delete Car"
                    >
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {car.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="text-center py-6 sm:py-8 text-gray-500 text-xs sm:text-sm"
                >
                  No cars found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
