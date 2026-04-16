import React from "react";
import testimonials from "../assets/Testimonialdata";
import { FaCar, FaQuoteLeft, FaStar } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi";

const Testimonial = () => {
  return (
    <div className="relative bg-black py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Headeri */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800 mb-4">
            <FaCar className="text-orange-400 mr-2" />
            <span className="text-sm font-medium text-orange-400">Customers</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-white">
            Premium <span className="text-orange-400">Drive</span> Experience
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Hear from our satisfied customers who have enjoyed driving with us.
          </p>
        </div>

        {/* Testimonials gridi */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-gray-900 rounded-xl p-5 shadow hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center mb-3">
                <FaQuoteLeft className="text-orange-400" />
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`text-sm ${i < t.rating ? "text-orange-400" : "text-gray-700"}`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-gray-300 italic mb-4">"{t.comment}"</p>

              <div className="flex items-center mb-3 text-sm text-gray-400">
                <GiSteeringWheel className="mr-2 text-orange-400" />
                <span>{t.car}</span>
              </div>

              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold">
                  {t.name.charAt(0)}
                </div>
                <div className="ml-3">
                  <h3 className="text-white font-semibold text-sm">{t.name}</h3>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Drive in Style?
          </h2>
          <p className="text-gray-400 mb-6 text-sm sm:text-base">
            Join thousands of happy customers and book your luxury car today.
          </p>
          <a
            href="/cars"
            className="inline-block bg-orange-500 hover:bg-orange-400 text-white font-bold py-2 px-6 rounded-full transition transform hover:scale-105"
          >
            Book Now
          </a>
        </div>

      </div>
    </div>
  );
};

export default Testimonial;