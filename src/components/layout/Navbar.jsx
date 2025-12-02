import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Utensils, Wheat } from 'lucide-react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/directory', label: 'Directory' },
    { to: '/resources', label: 'Resources' },
    { to: '/impact', label: 'Impact' },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-navy-900 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="flex items-center justify-center w-10 h-10 bg-gold-500 rounded-full">
              <Utensils className="w-5 h-5 text-navy-900" />
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-lg font-semibold">The Norfolk</span>
              <span className="block text-sm text-gold-500 -mt-1">Restaurant Initiative</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 hover:text-gold-500 ${
                    isActive ? 'text-gold-500' : 'text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/donate"
              className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold py-2 px-5 rounded-lg transition-colors duration-200"
            >
              Donate
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-navy-800 transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pb-4 space-y-2 bg-navy-800">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block py-3 px-4 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-gold-500 text-navy-900'
                    : 'text-white hover:bg-navy-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/donate"
            onClick={() => setIsOpen(false)}
            className="block py-3 px-4 mt-2 bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold rounded-lg text-center transition-colors duration-200"
          >
            Donate
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
