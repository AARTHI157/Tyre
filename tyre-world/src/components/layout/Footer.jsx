import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { GiTireTracks } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-300 border-t-4 border-red-600">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-red-600 rounded-full blur-sm opacity-50"></div>
                <div className="relative bg-white p-2 rounded-full border-4 border-red-600">
                  <GiTireTracks className="text-red-600 text-3xl" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-black text-red-600">H</span>
                  <span className="text-2xl font-black text-accent-green">T</span>
                  <span className="text-2xl font-black text-red-600">P</span>
                </div>
                <p className="text-xs text-gray-400 font-semibold">SINCE 2007</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for premium tyres and professional services. Quality, reliability, and customer satisfaction guaranteed.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-red-600 p-3 rounded-lg hover:bg-red-700 transition-colors duration-300">
                <FaFacebook className="text-xl text-white" />
              </a>
              <a href="#" className="bg-red-600 p-3 rounded-lg hover:bg-red-700 transition-colors duration-300">
                <FaTwitter className="text-xl text-white" />
              </a>
              <a href="#" className="bg-red-600 p-3 rounded-lg hover:bg-red-700 transition-colors duration-300">
                <FaInstagram className="text-xl text-white" />
              </a>
              <a href="#" className="bg-red-600 p-3 rounded-lg hover:bg-red-700 transition-colors duration-300">
                <FaLinkedin className="text-xl text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-black mb-4 border-b-2 border-red-600 pb-2">QUICK LINKS</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-red-500 transition-colors font-semibold">Home</Link></li>
              <li><Link to="/products" className="hover:text-red-500 transition-colors font-semibold">Products</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition-colors font-semibold">Services</Link></li>
              <li><Link to="/about" className="hover:text-red-500 transition-colors font-semibold">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition-colors font-semibold">Contact</Link></li>
            </ul>
          </div>

          {/* Popular Brands */}
          <div>
            <h4 className="text-white text-lg font-black mb-4 border-b-2 border-red-600 pb-2">POPULAR BRANDS</h4>
            <ul className="space-y-2">
              <li className="hover:text-red-500 transition-colors cursor-pointer font-semibold">MRF Tyres</li>
              <li className="hover:text-red-500 transition-colors cursor-pointer font-semibold">Apollo Tyres</li>
              <li className="hover:text-red-500 transition-colors cursor-pointer font-semibold">CEAT Tyres</li>
              <li className="hover:text-red-500 transition-colors cursor-pointer font-semibold">Michelin</li>
              <li className="hover:text-red-500 transition-colors cursor-pointer font-semibold">Bridgestone</li>
              <li className="hover:text-red-500 transition-colors cursor-pointer font-semibold">Continental</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white text-lg font-black mb-4 border-b-2 border-red-600 pb-2">CONTACT US</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-red-600 mt-1 flex-shrink-0 text-xl" />
                <span className="font-semibold">Coimbatore, Pollachi</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-red-600 flex-shrink-0 text-xl" />
                <div>
                  <a href="tel:+919965917777" className="hover:text-red-500 transition-colors font-black block">
                    9965917777
                  </a>
                  <a href="tel:+919976027777" className="hover:text-red-500 transition-colors font-black block">
                    9976027777
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-red-600 flex-shrink-0 text-xl" />
                <a href="mailto:info@hindustaniantyer.com" className="hover:text-red-500 transition-colors font-semibold">
                  info@hindustaniantyer.com
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm text-gray-400">Business Hours:</p>
              <p className="text-white">Mon - Sat: 9:00 AM - 7:00 PM</p>
              <p className="text-white">Sunday: 10:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-2 border-red-600 mt-8 pt-8 text-center">
          <p className="text-gray-400 font-semibold">
            &copy; {currentYear} HTP - Hindustan Tyer. All rights reserved. |
            <Link to="/privacy" className="hover:text-red-500 transition-colors ml-2">Privacy Policy</Link> |
            <Link to="/terms" className="hover:text-red-500 transition-colors ml-2">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
