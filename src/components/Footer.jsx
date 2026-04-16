import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { GiCarKey } from "react-icons/gi";

const Footer = () => {
  return (
    <footer className="relative bg-linear-to-b from-gray-950 to-black text-white pt-16 sm:pt-20 md:pt-24 overflow-hidden">
      {/* Dekorativ top elements */}
      <div className="absolute top-0 left-0 w-full h-32 sm:h-40 md:h-48">
        <div className="absolute top-0 left-1/4 w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full bg-blue-500/10 blur-3xl"/>
        <div className="absolute top-0 right-1/3 w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full bg-cyan-500/10 blur-3xl"/>
        <div className="absolute top-12 w-full h-0.5 bg-linear-to-r from-transparent via-orange-600 to-transparent"/>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
          
          {/* Brenid */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center justify-center">
              <span className="font-bold tracking-wider text-white text-xl md:text-2xl lg:text-2xl">AutoBariX</span>
            </Link>
            <p className="text-gray-400 text-sm sm:text-base">Your trusted partner in automotive solutions.</p>
            <div className="flex space-x-3 sm:space-x-4">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-800 hover:bg-orange-400 transition-colors rounded-full flex items-center justify-center text-sm sm:text-base hover:shadow-lg hover:shadow-orange-400/50">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* disa linqe */}
          <div>
            <h3 className="text-lg font-[pacifico] sm:text-xl font-bold mb-4 relative pb-1">
              Quick links
              <span className="absolute left-0 bottom-0 block h-0.5 w-12 sm:w-16 bg-orange-400"/>
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
              {["Home","Cars","Contact us"].map((link, i) => (
                <li key={i}>
                  <Link to={link === "Home"? "/" : link === "Cars"? "/cars": "/contact"} className="flex items-center hover:text-orange-400 transition-colors">
                    <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* kontakto me mu */}
          <div>
            <h3 className="text-lg font-[pacifico] sm:text-xl font-bold mb-4 relative pb-1">
              Contact us
              <span className="absolute left-0 bottom-0 block h-0.5 w-12 sm:w-16 bg-orange-400"/>
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm sm:text-base">
              <li className="flex items-start"><FaMapMarkerAlt className="text-orange-400 mt-1 mr-2"/>203 Marsi, Balaj</li>
              <li className="flex items-start"><FaPhone className="text-orange-400 mt-1 mr-2"/>+1 (123) 456-7890</li>
              <li className="flex items-start"><FaEnvelope className="text-orange-400 mt-1 mr-2"/>info@autobariX.com</li>
            </ul>
            <div className="mt-4 sm:mt-6">
              <h4 className="font-medium text-sm sm:text-base mb-2">Opening Hours</h4>
              <div className="text-gray-400 text-xs sm:text-sm space-y-1">
                <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                <p>Sat: 10:00 AM - 4:00 PM</p>
                <p>Sun: Closed</p>
              </div>
            </div>
          </div>

          {/* pjesa me bo njewsletter */}
          <div>
            <h3 className="text-lg font-[pacifico] sm:text-xl font-bold mb-4 relative pb-1">
              Newsletter
              <span className="absolute left-0 bottom-0 block h-0.5 w-12 sm:w-16 bg-orange-400"/>
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mb-3">Subscribe to our newsletter for the latest updates and offers.</p>
            <form className="space-y-3">
              <input type="email" placeholder="Your email address" className="w-full bg-gray-800 border border-gray-700 rounded-lg py-2 px-3 sm:py-3 sm:px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white text-sm sm:text-base"/>
              <button type="submit" className="w-full flex items-center justify-center py-2 sm:py-3 bg-orange-400 hover:from-cyan-600 hover:to-blue-700 cursor-pointer text-white font-medium rounded-lg transition-transform duration-300 transform hover:-translate-y-1 text-sm sm:text-base">
                <GiCarKey className="mr-2"/>
                <span>Subscribe</span>
              </button>
            </form>
          </div>
        </div>

        {/* Footer posht footerit */}
        <div className="border-t border-gray-800 mt-10 sm:mt-12 pb-4 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm sm:text-base">
          <p>&copy; {new Date().getFullYear()} AutoBariX. All rights reserved.</p>
          <p className="mt-3 md:mt-0">Designed by <a href="https://github.com/Erbari" className="underline text-gray-400 hover:text-purple-500">Erbar Tahiri</a></p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;