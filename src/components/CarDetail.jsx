import { useState, useEffect } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import carsData from "../assets/carsData";
import { toast, ToastContainer } from "react-toastify";
import {
  FaArrowLeft,
  FaCog,
  FaGasPump,
  FaTachometerAlt,
  FaUserFriends,
} from "react-icons/fa";

const CarDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const car =
    location.state?.car ||
    carsData.find((c) => String(c.id) === id);

  const [today, setToday] = useState("");
  const [imgIndex, setImgIndex] = useState(0);

  const [form, setForm] = useState({
    pickupDate: "",
    returnDate: "",
    pickupLocation: "",
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  if (!car) {
    return <div className="p-4 text-white">Car not found</div>;
  }

  const images = [car.image, ...(car.images || [])];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const totalPrice = () => {
    if (form.pickupDate && form.returnDate) {
      const days = Math.max(
        1,
        Math.ceil(
          (new Date(form.returnDate) - new Date(form.pickupDate)) /
            (1000 * 60 * 60 * 24)
        )
      );
      return days * car.price;
    }
    return car.price;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Booking confirmed!");
    setForm({
      pickupDate: "",
      returnDate: "",
      pickupLocation: "",
      name: "",
      email: "",
      phone: "",
    });
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
      <ToastContainer />

      {/* mu kthy ne faqen kryesore sikur nje arrow  */}
      <button
        onClick={() => navigate("/cars")}
        className="mb-4 p-2 bg-gray-800 rounded-full hover:bg-gray-700"
      >
        <FaArrowLeft className="text-orange-400" />
      </button>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Majtas */}
        <div className="lg:w-2/3 space-y-6">
          
          {/* imazh */}
          <div className="relative rounded-xl overflow-hidden border border-gray-700">
            <img
              src={images[imgIndex]}
              className="w-full h-72 md:h-96 object-cover"
            />

            <div className="absolute bottom-3 right-3 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setImgIndex(i)}
                  className={`w-3 h-3 rounded-full ${
                    i === imgIndex
                      ? "bg-orange-400"
                      : "bg-gray-500"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* informata */}
          <div>
            <h1 className="text-3xl font-bold text-orange-400">
              {car.name}
            </h1>
            <p className="text-xl text-green-400">
              €{car.price}/day
            </p>
          </div>

          {/* specifikat e vetures */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-gray-800 p-3 rounded-lg text-center">
              <FaUserFriends className="mx-auto mb-1 text-orange-400" />
              <p className="text-sm">{car.seats} Seats</p>
            </div>

            <div className="bg-gray-800 p-3 rounded-lg text-center">
              <FaGasPump className="mx-auto mb-1 text-green-400" />
              <p className="text-sm">{car.fuel}</p>
            </div>

            <div className="bg-gray-800 p-3 rounded-lg text-center">
              <FaTachometerAlt className="mx-auto mb-1 text-yellow-400" />
              <p className="text-sm">{car.mileage}</p>
            </div>

            <div className="bg-gray-800 p-3 rounded-lg text-center">
              <FaCog className="mx-auto mb-1 text-blue-400" />
              <p className="text-sm">{car.transmission}</p>
            </div>
          </div>

          {/* Pershkrimi */}
          <div className="bg-gray-800 p-4 rounded-lg">
            <h2 className="text-lg font-semibold mb-2">
              About this car
            </h2>
            <p className="text-gray-300 text-sm">
              {car.description ||
                "Comfortable and reliable car for your trip."}
            </p>
          </div>
        </div>

        {/* Forma */}
        <div className="lg:w-1/3">
          <div className="bg-gray-800 p-5 rounded-xl space-y-4">
            
            <h2 className="text-xl font-bold">
              Reserve{" "}
              <span className="text-orange-400">
                your drive
              </span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              
              <input
                type="date"
                name="pickupDate"
                min={today}
                value={form.pickupDate}
                onChange={handleChange}
                className="w-full p-2 bg-black border border-gray-600 rounded"
                required
              />

              <input
                type="date"
                name="returnDate"
                min={today}
                value={form.returnDate}
                onChange={handleChange}
                className="w-full p-2 bg-black border border-gray-600 rounded"
                required
              />

              <input
                type="text"
                name="pickupLocation"
                placeholder="Pickup location"
                value={form.pickupLocation}
                onChange={handleChange}
                className="w-full p-2 bg-black border border-gray-600 rounded"
                required
              />

              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-2 bg-black border border-gray-600 rounded"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-2 bg-black border border-gray-600 rounded"
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full p-2 bg-black border border-gray-600 rounded"
                required
              />

              <p className="text-white font-semibold">
                Total: €{totalPrice()}
              </p>

              <button type="submit" className="w-full py-2 bg-orange-500 hover:bg-orange-400 rounded font-bold transition">
                Reserve Now
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CarDetail;