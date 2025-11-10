import React, { useEffect, useState } from "react";
import { assets } from "../../assets/asset";
import Title from "../../components/ownerComponents/Title";
import toast from "react-hot-toast";
import { UseAppContext } from "../../context/AppContext";

const Dashboard = () => {
  const { axios, isOwner, currency } = UseAppContext();

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });

  const dashboardCards = [
    {
      title: "Total Cars",
      value: data.totalCars,
      icon: assets.carIconColored,
      color: "from-blue-500/20 via-blue-100/30 to-white/40 border-blue-200/50",
    },
    {
      title: "Total Bookings",
      value: data.totalBookings,
      icon: assets.listIconColored,
      color:
        "from-purple-500/20 via-purple-100/30 to-white/40 border-purple-200/50",
    },
    {
      title: "Pending",
      value: data.pendingBookings,
      icon: assets.cautionIconColored,
      color:
        "from-yellow-400/20 via-yellow-100/30 to-white/40 border-yellow-200/50",
    },
    {
      title: "Confirmed",
      value: data.completedBookings,
      icon: assets.listIconColored,
      color:
        "from-green-500/20 via-green-100/30 to-white/40 border-green-200/50",
    },
  ];

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get("/api/owner/dashboard");
      if (data.success) {
        setData(data.dashboardData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData();
    }
  
  }, [isOwner]);

  return (
    <div className="p-6 md:p-10 bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen font-sans">
      {/* Title */}
      <div>
        <Title
          title="Admin Dashboard"
          subtitle="Track your fleet, bookings, and performance with precision analytics."
        />
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className={`relative group bg-gradient-to-br ${card.color} backdrop-blur-xl rounded-2xl border border-white/30 shadow-md transition-all duration-300 p-6 flex justify-between items-center overflow-hidden`}
          >
            {/* Decorative layers */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-40" />

            {/* Content */}
            <div className="flex-1 relative z-10">
              <h1 className="text-gray-600 text-sm font-medium uppercase tracking-wide">
                {card.title}
              </h1>
              <p className="text-4xl font-extrabold text-gray-900 mt-2 tracking-tight">
                {card.value}
              </p>
            </div>

            {/* Icon */}
            <div className="relative z-10 p-3 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/30 shadow-inner flex justify-center items-center">
              <img
                src={card.icon}
                alt=""
                className="w-8 h-8 opacity-90 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-12">
        {/* Recent Bookings */}
        <div className="col-span-1 xl:col-span-2 bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                Recent Bookings
              </h1>
              <p className="text-gray-500 text-sm">
                Latest customer booking activity
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {data.recentBookings.map((booking, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-4 px-4 rounded-xl cursor-pointer transition-all hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-blue-50 p-2 rounded-xl flex justify-center items-center">
                    <img
                      src={assets.listIconColored}
                      alt=""
                      className="w-5 h-5"
                    />
                  </div>
                  <div>
                    <p className="text-gray-800 font-medium text-base">
                      {booking.car.brand} {booking.car.model}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {booking.createdAt.split("T")[0]}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-700 text-base">
                    {currency}
                    {booking.price}
                  </p>
                  <p
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      booking.status === "Confirmed"
                        ? "bg-green-100 text-green-700"
                        : booking.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {booking.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="bg-gradient-to-br from-green-50 via-white to-green-100/50 border border-green-100 rounded-2xl shadow-lg p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-transparent to-transparent opacity-70"></div>
          <div className="relative z-10">
            <h1 className="text-xl font-bold text-gray-800">
              Monthly Revenue
            </h1>
            <p className="text-gray-500 text-sm mb-6">
              Revenue for current month
            </p>
          </div>

          <div className="text-center relative z-10">
            <p className="text-5xl font-extrabold text-green-600 drop-shadow-sm">
              {currency} {data.monthlyRevenue}
            </p>
            <div className="mt-4 w-24 mx-auto h-1 bg-gradient-to-r from-green-400 to-green-600 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
