import logo from "../assets/logo  .png"
import gmail_logo from "./email.png";
import facebook_logo from "./facebook.png";
import instagram_logo from "./instagram.png";
import twitter_logo from "./twitter.png";
// import menu_icon from "./menu_icon.svg";
// import search_icon from "./search_icon.svg"
// import close_icon from "./close_icon.svg"
// import users_icon from "./users_icon.svg"
// import car_icon from "./car_icon.svg"
// import location_icon from "./location_icon.svg"
// import fuel_icon from "./fuel_icon.svg"
import addIcon from "./add.png"
import carIcon from "./sedan.png"
import carIconColored from "./colorcar.png"
import dashboardIcon from "./dashboard.png"
import dashboardIconColored from "./dashboard (1).png"
import addIconColored from "./plus.png"
import listIcon from "./list.png"
import listIconColored from "./colorlist.png"
import cautionIconColored from "./caution-sign.png"
// import arrow_icon from "./arrow_icon.svg"
import star_icon from "./star.png"
import check_icon from "./checked.png"
// import tick_icon from "./tick_icon.svg"
import delete_icon from "./bin.png"
import eye_icon from "./eye.png"
import eye_close_icon from "./hidden.png"
// import filter_icon from "./filter_icon.svg"
import edit_icon from "./edit.png"
// import calendar_icon_colored from "./calendar_icon_colored.svg"
// import location_icon_colored from "./location_icon_colored.svg"
import testimonial_image_1 from "./man.png"
import testimonial_image_2 from "./woman.png"
import main_car from "./homeimg.png"
import banner_car_image from "./banner.jpg"
import user_profile from "./profile.png"
import upload_icon from "./image.png"
import car_image1 from "./challenger.jpg"
import car_image2 from "./gtr r35.jpg"
import car_image3 from "./bmwm5competition.jpg"
import car_image4 from './Volvo V60 .jpg'

export const cityList = ['New York', 'Los Angeles', 'Houston', 'Chicago']

export const assets = {
    logo,
    gmail_logo,
    facebook_logo,
    instagram_logo,
    twitter_logo,
    // menu_icon,
    // search_icon,
    // close_icon,
    // users_icon,
    edit_icon,
    // car_icon,
    // location_icon,
    // fuel_icon,
    // addIcon,
    carIcon,
    carIconColored,
    dashboardIcon,
    dashboardIconColored,
    // addIconColored,
    listIcon,
    listIconColored,
    cautionIconColored,
    // calendar_icon_colored,
    // location_icon_colored,
    // arrow_icon,
    star_icon,
    check_icon,
    // tick_icon,
    delete_icon,
    eye_icon,
    eye_close_icon,
    // filter_icon,
    testimonial_image_1,
    testimonial_image_2,
    main_car,
    banner_car_image,
    // car_image1,
    upload_icon,
    user_profile,
    car_image2,
    car_image3,
    car_image4,
}

export const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Cars", path: "/cars" },
    { name: "My Bookings", path: "/my-bookings" },
    // {name : 'Contact Us' , path: "/contact"}
]

export const ownerMenuLinks = [
    { name: "Dashboard", path: "/owner", icon: dashboardIcon, coloredIcon: dashboardIconColored },
    { name: "Add car", path: "/owner/add-car", icon: addIcon, coloredIcon: addIconColored },
    { name: "Manage Cars", path: "/owner/manage-cars", icon: carIcon, coloredIcon: carIconColored },
    { name: "Manage Bookings", path: "/owner/manage-bookings", icon: listIcon, coloredIcon: listIconColored },
]

export const dummyUserData = {
  "_id": "6847f7cab3d8daecdb517095",
  "name": "Shibili",
  "email": "admin@example.com",
  "role": "owner",
  "image": user_profile,
}

export const dummyCarData = [
    {
        "_id": "67ff5bc069c03d4e45f30b77",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "DODGE",
        "model": "Challenger SRT Hellcat",
        "image": car_image1,
        "year": 2015,
        "category": "Sedan",
        "seating_capacity": 2,
        "fuel_type": "petrol",
        "transmission": "Semi-Automatic",
        "pricePerDay": 300,
        "location": "New York",
        "description": "Dodge Challenger SRT Hellcat is a 707-horsepower muscle car featuring a supercharged 6.2-liter supercharged HEMI V8 engine",
        "isAvaliable": true,
        "createdAt": "2025-04-16T07:26:56.215Z",
    },
    {
        "_id": "67ff6b758f1b3684286a2a65",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Nissan",
        "model": "GTR r35",
        "image": car_image2,
        "year": 2018,
        "category": "Coupe",
        "seating_capacity": 4,
        "fuel_type": "petrol",
        "transmission": "Manual",
        "pricePerDay": 300,
        "location": "Chicago",
        "description": "The Nissan gtr r35 is a sports coupe  produced by Nissan. The r35 made its debut in twin-turbocharged 3.8L V6 engine.",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:33:57.993Z",
    },
    {
        "_id": "67ff6b9f8f1b3684286a2a68",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "BMW ",
        "model": "m5 Competition",
        "image": car_image3,
        "year": 2023,
        "category": "Sedan",
        "seating_capacity": 4,
        "fuel_type": "hybrid",
        "transmission": "semi-automatic",
        "pricePerDay": 200,
        "location": "Los Angeles",
        "description": "The BMW M5 Competition is a high-performance luxury sedan, with the latest generation (2025 model) featuring a plug-in hybrid powertrain",
        "isAvaliable": true,
        "createdAt": "2025-04-16T08:34:39.592Z",
    },
    {
        "_id": "68009c93a3f5fc6338ea7e34",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "VOLVO",
        "model": "V60",
        "image": car_image4,
        "year": 2010,
        "category": "Wagon",
        "seating_capacity": 4,
        "fuel_type": "petrol",
        "transmission": "Semi-Automatic",
        "pricePerDay": 250,
        "location": "Houston",
        "description": "The Volvo V60 is a mid-size sports wagon known for its elegant, sporty Scandinavian design, featuring signature and a distinctive grille",
        "isAvaliable": true,
        "createdAt": "2025-04-17T06:15:47.318Z",
    }
];

export const dummyMyBookingsData = [
    {
        "_id": "68482bcc98eb9722b7751f70",
        "car": dummyCarData[0],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-13T00:00:00.000Z",
        "returnDate": "2025-06-14T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T12:57:48.244Z",
    },
    {
        "_id": "68482bb598eb9722b7751f60",
        "car": dummyCarData[1],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-12T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 130,
        "createdAt": "2025-06-10T12:57:25.613Z",
    },
    {
        "_id": "684800fa0fb481c5cfd92e56",
        "car": dummyCarData[2],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 600,
        "createdAt": "2025-06-10T09:55:06.379Z",
    },
    {
        "_id": "6847fe790fb481c5cfd92d94",
        "car": dummyCarData[3],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T09:44:25.410Z",
    }
]

export const dummyDashboardData = {
    "totalCars": 4,
    "totalBookings": 2,
    "pendingBookings": 0,
    "completedBookings": 2,
    "recentBookings": [
        dummyMyBookingsData[0],
        dummyMyBookingsData[1]
    ],
    "monthlyRevenue": 840
}