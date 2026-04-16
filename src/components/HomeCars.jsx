import carsData from "../assets/HcarsData";
import { ArrowRight, Users, Fuel, Gauge } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const HomeCars = () => {
  const cars = carsData.slice(0, 6);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  const [show, setShow] = useState(false);

 useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setShow(true), 50);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full min-h-screen py-16 bg-black text-white">
      
      {/* headeri */}
      <div className="text-center mb-14 px-4 max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          Explore Our Exclusive Collection of Premium Cars
        </h1>
        <p className="text-gray-400">
          Discover the perfect blend of performance, luxury, and innovation with our curated selection of premium vehicles.
        </p>
      </div>

      {/* pjesa e grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto">
        {cars.map((car, i) => (
          <div
            key={car.id}
            className={`bg-gray-900 rounded-xl overflow-hidden shadow-lg transition duration-500 ${
              show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            {/* imazhi */}
            <div className="h-52 overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

            {/* kontenti */}
            <div className="p-4">
              <h2 className="text-lg font-bold">{car.name}</h2>
              <p className="text-gray-400 text-sm">
                {car.type} • {car.year}
              </p>

              {/* specifikat */}
              <div className="flex justify-between text-sm text-gray-400 mt-3">
                <span className="flex items-center gap-1">
                  <Users size={14} /> {car.seats}
                </span>
                <span className="flex items-center gap-1">
                  <Fuel size={14} /> {car.fuel}
                </span>
                <span className="flex items-center gap-1">
                  <Gauge size={14} /> {car.mileage}
                </span>
              </div>

              {/* qmimi + butoni */}
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-black text-white">
                    €{car.price}<span className="text-xs text-gray-500 font-normal">/day</span>
                  </span>

                <button onClick={() => navigate(`/cars/${car.id}`, { state: { car } })} className="group flex items-center gap-1 text-sm font-medium text-orange-400 hover:text-orange-300 transition relative">
                  Book
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                  {/* vija e portokallt */}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeCars;