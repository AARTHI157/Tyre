import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaPhone, FaShoppingCart, FaCircle } from 'react-icons/fa';
import { GiTireTracks } from 'react-icons/gi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-black shadow-lg py-3' : 'bg-black/95 backdrop-blur-sm py-4'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-red-600 rounded-full blur-sm opacity-50"></div>
              <div className="relative bg-white p-2 rounded-full border-4 border-red-600 group-hover:scale-110 transition-transform duration-300">
                <GiTireTracks className="text-red-600 text-3xl" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-2xl font-black tracking-tight text-red-600">H</span>
                <span className="text-2xl font-black tracking-tight text-accent-green">T</span>
                <span className="text-2xl font-black tracking-tight text-red-600">P</span>
              </div>
              <p className="text-xs text-gray-300 font-semibold">SINCE 2007</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-white hover:text-red-500 font-bold text-sm tracking-wide transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+919965917777" className="flex items-center gap-2 text-white hover:text-red-500 transition-colors">
              <FaPhone className="text-red-600" />
              <span className="font-bold">9965917777</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-white hover:text-red-500 transition-colors"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-gray-700 pt-4 animate-fadeIn">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-white hover:text-red-500 hover:bg-red-900/30 rounded-lg px-4 transition-all duration-300 font-semibold"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+919965917777"
              className="flex items-center gap-2 py-2 px-4 text-white hover:text-red-500 hover:bg-red-900/30 rounded-lg transition-all"
            >
              <FaPhone className="text-red-600" />
              <span>9965917777</span>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
