import React from 'react'

const Newsletter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-2 py-16 px-6">
      <h1 className="md:text-4xl text-2xl font-semibold text-gray-900">
        Never Miss a Deal!
      </h1>
      <p className="md:text-lg text-gray-500/80 pb-6 max-w-xl">
        Subscribe to get the latest offers, new arrivals, and exclusive discounts
      </p>

      <form className="flex items-center justify-between max-w-xl w-full h-12 md:h-14 border border-gray-300 rounded-full overflow-hidden shadow-sm">
        <input
          className="w-full h-full px-5 text-gray-700 placeholder-gray-400 outline-none"
          type="email"
          placeholder="Enter your email address"
          required
        />
        <button
          type="submit"
          className="h-full px-8 md:px-12 bg-indigo-600 hover:bg-indigo-700 text-white font-medium tracking-wide transition-all duration-300 rounded-full ml-2 shadow-md hover:shadow-lg"
        >
          Subscribe
        </button>
      </form>
    </div>
  )
}

export default Newsletter
