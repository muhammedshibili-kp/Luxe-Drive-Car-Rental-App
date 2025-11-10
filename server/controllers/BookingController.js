 
import Bookings from "../models/Bookings.js"
import Car from "../models/Car.js"


// Function to check avaliability of car for given date 
const checkAvailability = async (car, pickupDate, dropofDate) => {
 
    const bookings = await Bookings.find({
        car,
        pickupDate: { $lte: dropofDate },
        dropofDate: { $gte: pickupDate }, 
    })

    return bookings.length === 0

}

//API check to the availability of car for the given date and location

export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const { location, pickupDate, dropofDate } = req.body

        // Fetch all available car for the given location 

        const cars = await Car.find({ location, isAvailable: true })

        //check avaliable car for given date range using promise

        const availableCarPromises = cars.map(async (car) => {
            const isAvailable = await checkAvailability(car._id, pickupDate, dropofDate)
            return ({ ...car._doc, isAvailable: isAvailable })
        })
        let availableCars = await Promise.all(availableCarPromises)
        availableCars = availableCars.filter(car => car.isAvailable === true)

        res.json({ success: true, availableCars })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}

//API create booking 

export const createBooking = async (req, res) => {
    try {
        const { _id } = req.user
        const { car, pickupDate, dropofDate } = req.body

        const isAvailable = await checkAvailability(car, pickupDate, dropofDate)
        if (!isAvailable) {
            res.json({ success: false, message: 'car is not available' })
        }
        const carData = await Car.findById(car)

        // calculate price based on pickupdate and dropof date 

        const picked = new Date(pickupDate)
        const dropped = new Date(dropofDate)
        const noOfDays = Math.ceil((dropped - picked) / (1000 * 60 * 60 * 24))
        const price = carData.pricePerDay * noOfDays

        await Bookings.create({ car, owner: carData.owner, user: _id, pickupDate, dropofDate, price })

        res.json({ success: true, message: 'booking created ' })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

//API to list bookings 

export const getUserBookings = async (req, res) => {
    try {
        const { _id } = req.user
        const bookings = await Bookings.find({ user: _id }).populate('car').sort({ createdAt: -1 })

        res.json({ success: true, bookings })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

//API to get Owner Bookings

export const getOnwerBookings = async (req, res) => {
    try {
        if (req.user.role !== "owner") {
            return res.json({ success: false, message: 'unauthorized' })
        }
        const bookings = await Bookings.find({ owner: req.user._id }).populate('car user').select('-user.password').sort({ createdAt: -1 })
        res.json({ success: true, bookings })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

//API changing booking status
export const changeBookingStatus = async (req, res) => {
    try {
        const { _id } = req.user
        const { bookingId, status } = req.body
        const booking = await Bookings.findById( bookingId )

        if (booking.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: "Unauthorized" })
        }

        booking.status = status
        await booking.save()

        res.json({ success: true, message: "status updated" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }


}
