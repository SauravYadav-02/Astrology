import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-custom-cream text-custom-brown mt-16">
      
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">

        {/* Website Info */}
        <div className="hover:-translate-y-1 transition-transform duration-300">
          <h2 className="text-2xl font-bold mb-3 hover:text-[#3b281f] transition-colors">
            AstroGuide
          </h2>

          <p className="leading-relaxed">
            AstroGuide is a modern astrology web application designed to help
            you explore zodiac insights, birth charts, and tarot readings.
            Discover deeper meaning in your life and make better decisions
            through astrology guidance.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2">

            <li>
              <Link
                to="/"
                className="hover:text-black hover:underline transition-all duration-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="hover:text-black hover:underline transition-all duration-300"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/services"
                className="hover:text-black hover:underline transition-all duration-300"
              >
                Services
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-black hover:underline transition-all duration-300"
              >
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* Contact */}
        <div className="hover:-translate-y-1 transition-transform duration-300">
          <h3 className="text-xl font-semibold mb-3">
            Contact
          </h3>

          <p className="hover:text-black transition-colors duration-300">
            Email: astroguide@email.com
          </p>

          <p className="hover:text-black transition-colors duration-300">
            Phone: +91 98765 43210
          </p>

          <p className="hover:text-black transition-colors duration-300">
            Location: India
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#5C4033] text-center py-4 text-sm hover:bg-[#f0dca0] transition-colors duration-300">
        © {new Date().getFullYear()} AstroGuide. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;