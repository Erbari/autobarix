import carsData from "../assets/carsData";
import { ArrowRight, Users, Fuel, Gauge, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Cars = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); 

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);


  const filteredCars = carsData.filter((car) =>
    car.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen py-16 bg-black text-white">
      <div className="text-center mt-10 mb-10 px-4 max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
          Premium <span className="text-orange-500">Fleet</span>
        </h1>
        
        {/* --- qitu une kam me hskru per nja kerr --- */}
        <div className="relative max-w-md mx-auto mt-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search for a car (e.g. BMW, Audi...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 py-3 pl-12 pr-4 rounded-full focus:outline-none focus:border-orange-500 transition-all text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 max-w-6xl mx-auto">
        {filteredCars.length > 0 ? (
          filteredCars.map((car, i) => (
            <div
              key={car.id}
              className={`bg-gray-900 rounded-xl overflow-hidden shadow-lg transition duration-500 ${
                show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-4">
                <h2 className="text-lg font-bold">{car.name}</h2>
                <p className="text-gray-400 text-sm mb-3">
                  {car.type} • {car.year}
                </p>

                <div className="flex justify-between text-sm text-gray-400 mt-3 border-b border-gray-800 pb-4">
                  <span className="flex items-center gap-1">
                    <Users size={14} className="text-orange-500" /> {car.seats}
                  </span>
                  <span className="flex items-center gap-1">
                    <Fuel size={14} className="text-orange-500" /> {car.fuel}
                  </span>
                  <span className="flex items-center gap-1">
                    <Gauge size={14} className="text-orange-500" /> {car.mileage}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-black text-white">
                    €{car.price}<span className="text-xs text-gray-500 font-normal">/day</span>
                  </span>
                  <button
                    onClick={() => navigate(`/cars/${car.id}`, { state: { car } })}
                    className="group flex items-center gap-1 text-sm font-bold text-orange-500 hover:text-orange-400 transition"
                  >
                    Book Now
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          /* Mesazhi nëse nuk gjendet asnjë kerr */
          <div className="col-span-full text-center py-20">
            <p className="text-gray-500 text-lg italic">No cars found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;