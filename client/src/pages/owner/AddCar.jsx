import React, { useState } from "react";
import { Check } from "lucide-react";
import Title from "../../components/ownerComponents/Title";
import { assets } from "../../assets/asset";
import { UseAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddCar = () => {
  const { currency, axios } = UseAppContext()
  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: 0,
    pricePerDay: 0,
    category: "",
    transmission: "",
    fuel_type: "",
    seating_capacity: 0,
    location: "",
    description: "",
  });
  const [isLoading, setIsLoading] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return null
    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append('image', image)
      formData.append('carData', JSON.stringify(car))

      const { data } = await axios.post('/api/owner/add-car',formData)
      if (data.success) {
        toast.success(data.message)
        setImage(null)
        setCar({
          brand: "",
          model: "",
          year: 0,
          pricePerDay: 0,
          category: "",
          transmission: "",
          fuel_type: "",
          seating_capacity: 0,
          location: "",
          description: "",
        })
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }

  }
  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 md:px-10">
      {/* Header */}
      <div className="w-full max-w-6xl">
        <Title
          title="Add New Car"
          subtitle="List your car by providing complete specifications and details below."
        />
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl mt-8 bg-white rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-gray-100 p-8 md:p-12 space-y-10"
      >
        {/* Upload */}
        <div className="flex flex-col items-center">
          <label
            htmlFor="car-image"
            className="w-40 h-40 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-blue-500 transition duration-300 cursor-pointer bg-gray-50 hover:bg-gray-100"
          >
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt="Car upload"
              className="w-36 h-36 object-cover rounded-xl"
            />
            <input
              type="file"
              id="car-image"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
          <p className="text-sm text-gray-500 mt-3">
            Click to upload your car image
          </p>
        </div>

        {/* Brand & Model */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-gray-600 font-medium">Brand</label>
            <input
              type="text"
              placeholder="e.g. Tesla, BMW"
              value={car.brand}
              required
              onChange={(e) => setCar({ ...car, brand: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600 font-medium">Model</label>
            <input
              type="text"
              placeholder="e.g. Model S, A4"
              value={car.model}
              required
              onChange={(e) => setCar({ ...car, model: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Year / Price / Category */}
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="text-sm text-gray-600 font-medium">Year</label>
            <input
              type="number"
              placeholder="2025"
              value={car.year}
              required
              onChange={(e) => setCar({ ...car, year: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">
              Daily Price ({currency})
            </label>
            <input
              type="number"
              placeholder="100"
              value={car.pricePerDay}
              required
              onChange={(e) => setCar({ ...car, pricePerDay: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">
              Category
            </label>
            <select
              value={car.category}
              onChange={(e) => setCar({ ...car, category: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="">Select category</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Wagon">Wagon</option>
              <option value="Van">Van</option>
            </select>
          </div>
        </div>

        {/* Transmission / Fuel / Capacity / Location */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <label className="text-sm text-gray-600 font-medium">
              Transmission
            </label>
            <select
              value={car.transmission}
              onChange={(e) => setCar({ ...car, transmission: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="">Select transmission</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">
              Fuel Type
            </label>
            <select
              value={car.fuel_type}
              onChange={(e) => setCar({ ...car, fuel_type: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="">Select fuel type</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">
              Seating Capacity
            </label>
            <input
              type="number"
              placeholder="4"
              value={car.seating_capacity}
              required
              onChange={(e) =>
                setCar({ ...car, seating_capacity: e.target.value })
              }
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">
              Location
            </label>
            <select
              value={car.location}
              onChange={(e) => setCar({ ...car, location: e.target.value })}
              className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            >
              <option value="">Select location</option>
              <option value="New York">New York</option>
              <option value="Los Angeles">Los Angeles</option>
              <option value="Houston">Houston</option>
              <option value="Chicago">Chicago</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-sm text-gray-600 font-medium">
            Description
          </label>
          <textarea
            placeholder="Describe the car..."
            value={car.description}
            required
            onChange={(e) => setCar({ ...car, description: e.target.value })}
            className="w-full mt-2 border border-gray-200 rounded-xl px-4 py-3 h-32 resize-none outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          ></textarea>
        </div>

        {/* Submit */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Check className="w-5 h-5" /> {isLoading ? 'Listing ...' : 'Add Your Car'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCar;
