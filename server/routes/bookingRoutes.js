import express from 'express'
import { changeBookingStatus, checkAvailabilityOfCar, createBooking, getOnwerBookings, getUserBookings } from '../controllers/BookingController.js'
import { protect } from '../middleware/Auth.js'
const bookingRoutes = express.Router()


bookingRoutes.post('/check-availability' , checkAvailabilityOfCar)
bookingRoutes.post('/create',protect, createBooking)
bookingRoutes.get('/user',protect,getUserBookings)
bookingRoutes.get('/owner' ,protect, getOnwerBookings)
bookingRoutes.post('/change-status' ,protect, changeBookingStatus)

export default bookingRoutes