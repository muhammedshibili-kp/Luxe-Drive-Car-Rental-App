import React, { useState } from 'react'
import { assets, cityList } from '../assets/asset'
import { Calendar } from 'lucide-react'
import { UseAppContext } from '../context/AppContext'
import { motion } from 'framer-motion' // ✅ Added motion import
import './Hero.css'

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState('')
  const { pickupDate, setPickupDate, dropofDate, setDropofDate, navigate } = UseAppContext()

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/cars?pickupLocation=' + pickupLocation + '&pickupDate=' + pickupDate + '&dropofDate=' + dropofDate)
  }

  return (
    <section
      className="text-white flex flex-col items-center justify-start pt-20 min-h-screen relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${assets.main_car})`,
        backgroundSize: 'cover',
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-opacity-20"></div>

      {/* Content wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 50 }} // fade in + slide up
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center justify-start w-full px-4 sm:px-6 md:px-8"
      >
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center text-gray-700 mb-7 leading-tight"
        >
          Discover the world on wheels <br /> with our car rental service
        </motion.h1>

        {/* Search Form */}
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col sm:flex-wrap md:flex-nowrap md:flex-row justify-between items-stretch bg-white rounded-2xl shadow-lg w-full max-w-5xl px-4 sm:px-6 py-5 gap-4 md:gap-6"
          onSubmit={handleSearch}
        >
          {/* Pick-up Location */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col gap-2 flex-1 min-w-[160px]"
          >
            <p className="text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
              Select location
            </p>
            <select
              value={pickupLocation}
              onChange={e => setPickupLocation(e.target.value)}
              required
              className="w-full bg-gray-50 border border-gray-300 text-gray-700 text-sm rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black focus:border-black transition"
            >
              <option value="">Pick-up Location</option>
              {cityList.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Pick-up Date */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col flex-1 min-w-[160px]"
          >
            <label className="text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
              Pick-up date
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50">
              <Calendar className="text-gray-500 mr-2" size={18} />
              <input
                type="date"
                className="w-full bg-transparent outline-none text-gray-700 text-sm"
                value={pickupDate}
                onChange={e => setPickupDate(e.target.value)}
              />
            </div>
          </motion.div>

          {/* Drop-off Date */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex flex-col flex-1 min-w-[160px]"
          >
            <label className="text-sm font-semibold text-gray-700 mb-1 sm:mb-2">
              Drop-off date
            </label>
            <div className="flex items-center border border-gray-300 rounded-xl px-3 py-2 bg-gray-50">
              <Calendar className="text-gray-500 mr-2" size={18} />
              <input
                type="date"
                className="w-full bg-transparent outline-none text-gray-700 text-sm"
                value={dropofDate}
                onChange={e => setDropofDate(e.target.value)}
              />
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="flex flex-col justify-end w-full sm:w-auto"
          >
            <button
              type="submit"
              className="bg-black text-white rounded-xl px-6 py-3 font-semibold hover:bg-gray-900 transition-all whitespace-nowrap w-full sm:w-auto"
            >
              Find a Vehicle →
            </button>
          </motion.div>
        </motion.form>
      </motion.div>
    </section>
  )
}

export default Hero
