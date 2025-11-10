import mongoose, { mongo } from "mongoose";


const {ObjectId} = mongoose.Schema.Types

const bookingSchema = new mongoose.Schema({
    car : {type : ObjectId , ref:"Car", require:true},
    user : {type : ObjectId , ref:"User", require:true},
    owner : {type : ObjectId , ref:"User", require:true},
    pickupDate : {type : Date , require:true},
    dropofDate : {type : Date , require:true},
    status : {type : String,enum:["Pending","Confirmed","Cancelled"] , default:"Pending"},
    price : {type : Number , require:true},

},{timestamps:true})


const Bookings = mongoose.model("Bookings" , bookingSchema)

export default Bookings;