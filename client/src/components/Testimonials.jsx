import React, { useEffect } from "react";
import Title from "./Title";
import { assets } from "../assets/asset";
import AOS from "aos";
import "aos/dist/aos.css";

const Testimonials = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 120,
    });
  }, []);

  const testimonials = [
    {
      name: "Emma Rodriguez",
      location: "Barcelona, Spain",
      image: assets.testimonial_image_2,
      
      testimonial:
        "Buying experience was fantastic. The dealer helped us choose the perfect model. Ride quality and comfort are unmatched!",
    },
    {
      name: "John Doe",
      location: "New York, USA",
      image: assets.testimonial_image_1,
      testimonial:
        "The process was seamless and stress-free. The staff was kind, and the car was spotless. Highly recommend their service!",
    },
    {
      name: "Ngabo Robert",
      location: "Sydney, Australia",
      image: assets.testimonial_image_2,
      testimonial:
        "They offer a great selection of vehicles at fair prices. Professional staff and trustworthy service — top-notch experience!",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-[#0a0a0a] via-[#111111] to-[#1a1a1a] text-white py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-40 left-0 w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400/10 blur-3xl rounded-full" />

      {/* Title Section */}
      <div className="relative z-10 text-center mb-20" data-aos="fade-up">
        <h2 className="text-3xl md:text-5xl font-bold text-yellow-400 tracking-wide">
          Kind Words From Our Clients
        </h2>
        <p className="mt-4 text-gray-300 text-lg max-w-2xl mx-auto">
          Hear directly from those who’ve trusted LuxeDrive for their premium car rental experience.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {testimonials.map((t, i) => (
          <div
            key={i}
            data-aos="fade-up"
            data-aos-delay={i * 150}
            className="group bg-gradient-to-br from-[#1a1a1a] to-[#242424] border border-yellow-500/10 p-8 rounded-2xl shadow-lg hover:shadow-[0_0_25px_rgba(255,215,0,0.15)] transition-all duration-500 transform hover:-translate-y-2 flex flex-col justify-between h-full relative overflow-hidden"
          >
            {/* Glow hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br from-yellow-400 to-transparent transition-opacity duration-500 rounded-2xl" />

            {/* Avatar + Info */}
            <div>
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-yellow-400"
                />
                <div>
                  <h3 className="text-lg font-semibold text-white leading-tight">
                    {t.name}
                  </h3>
                  <p className="text-sm text-gray-400">{t.location}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mt-4">
                {Array(5)
                  .fill(0)
                  .map((_, idx) => (
                    <img
                      key={idx}
                      src={assets.star_icon}
                      alt="star"
                      className="w-5 h-5 brightness-125"
                    />
                  ))}
              </div>
            </div>

            {/* Testimonial Text */}
            <p className="text-gray-300 mt-6 leading-relaxed italic">
              “{t.testimonial}”
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
