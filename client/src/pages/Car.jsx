import React, { useEffect, useState } from 'react'
import CarCard from '../components/CarCard'
import Title from '../components/Title'
import { Search, Filter } from 'lucide-react'
import { UseAppContext } from '../context/AppContext'
import { useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'

const Car = () => {
  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation')
  const pickupDate = searchParams.get('pickupDate')
  const dropofDate = searchParams.get('dropofDate')

  const { cars, axios } = UseAppContext()
  const [input, setInput] = useState('')
  const [filteredCars, setFilteredCars] = useState([])

  const isSearchData = pickupLocation && pickupDate && dropofDate

  const applyFilter = async () => {
    if (input === '') {
      setFilteredCars(cars)
      return null
    }
    const filtered = cars.slice().filter((car) => {
      return (
        car.brand.toLowerCase().includes(input.toLowerCase()) ||
        car.model.toLowerCase().includes(input.toLowerCase()) ||
        car.transmission.toLowerCase().includes(input.toLowerCase()) ||
        car.category.toLowerCase().includes(input.toLowerCase())
      )
    })
    setFilteredCars(filtered)
  }

  const searchAvailabilityCars = async () => {
    const { data } = await axios.post('/api/bookings/check-available', {
      location: pickupLocation,
      pickupDate,
      dropofDate,
    })
    if (data.success) {
      setFilteredCars(data.availableCars)
      if (data.availableCars.length === 0) {
        toast('No cars available')
      }
      return null
    }
  }

  useEffect(() => {
    isSearchData && searchAvailabilityCars()
  }, [])

  useEffect(() => {
    cars.length > 0 && !isSearchData && applyFilter()
  }, [input, cars])

  return (
    <div className="bg-white min-h-screen px-6 md:px-16 lg:px-24 xl:px-32 py-20">
      {/* Title Section */}
      <div className="text-center mb-16">
        <Title
          title="Available Cars"
          subtitle="Browse our selection of premium vehicles available for your next adventure"
        />

        {/* Search Bar */}
        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-3 bg-gray-100 rounded-full px-6 py-3 w-full sm:w-3/4 md:w-1/2 lg:w-2/5 shadow-inner border border-gray-200">
            <Search className="text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search by make, model, or features"
              onChange={(e) => setInput(e.target.value)}
              value={input}
              className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-500"
            />
            <Filter className="text-gray-500 cursor-pointer hover:text-gray-700" size={20} />
          </div>
        </div>
      </div>

      {/* Car List Section */}
      <div className="max-w-7xl mx-auto">
        <p className="text-gray-600 mb-8 text-center md:text-left">
          Showing <span className="font-semibold text-gray-900">{filteredCars.length}</span> Cars
        </p>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-14">
          {filteredCars.map((car, index) => (
            <div key={index} className="flex justify-center">
              <div className="w-full max-w-[360px] transition-transform duration-300">
                <CarCard car={car} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Car
