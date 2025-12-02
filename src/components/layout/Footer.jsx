import { Link } from 'react-router-dom';
import { Utensils, Instagram, Facebook, Twitter } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/directory', label: 'Directory' },
    { to: '/resources', label: 'Resources' },
    { to: '/impact', label: 'Impact' },
  ];

  const socialLinks = [
    { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' },
    { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
    { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
  ];

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 bg-gold-500 rounded-full">
                <Utensils className="w-5 h-5 text-navy-900" />
              </div>
              <div>
                <span className="font-serif text-lg font-semibold">The Norfolk</span>
                <span className="block text-sm text-gold-500 -mt-1">Restaurant Initiative</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              A community-driven initiative dedicated to digital equity for Norfolk's independent restaurants.
            </p>
            <p className="text-gold-500 font-serif italic">
              "Savor the Spirit of Norfolk"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-gold-500 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Section */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-navy-800 hover:bg-gold-500 hover:text-navy-900 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <p className="text-gray-400 text-sm">
              Norfolk, Virginia
            </p>
            <a
              href="mailto:hello@norfolkeats.org"
              className="text-gold-500 hover:text-gold-400 transition-colors"
            >
              hello@norfolkeats.org
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-800 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Norfolk Restaurant Initiative. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            NRI is a 501(c)(3) nonprofit organization.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
