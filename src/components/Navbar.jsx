import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logocar2.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/cars", label: "Cars" },
    { to: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const active = (path) =>
    path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(path);

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center">
          <div
            className={`bg-white/95 backdrop-blur-md w-full rounded-full shadow border transition-all ${
              scrolled ? "py-2 px-4" : "py-3 px-6"
            }`}
          >
            <div className="flex items-center justify-between">

              {/* logoja */}
              <Link to="/" className="flex items-center">
                <img src={logo} className="h-8" />
                <span className="ml-2 font-bold text-gray-900">
                  AutoBariX
                </span>
              </Link>

              {/* desktop links */}
              <div className="hidden md:flex gap-6">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={`text-sm ${
                      active(l.to)
                        ? "text-orange-600 underline"
                        : "text-gray-700 hover:text-orange-500"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>

              {/* butoni per mobil  */}
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden p-2"
              >
                {open ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* menu per telefon */}
      <div
        className={`md:hidden transition-all ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="bg-white shadow mt-2 mx-3 rounded-lg p-3">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-700 hover:text-orange-500"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;