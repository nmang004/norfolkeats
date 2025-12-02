import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft, Utensils } from 'lucide-react';
import Button from '../components/ui/Button';

function NotFound() {
  return (
    <div className="min-h-[80vh] bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Illustration */}
        <div className="mb-8">
          <div className="relative inline-block">
            {/* Plate */}
            <div className="w-40 h-40 mx-auto rounded-full bg-white shadow-lg border-4 border-gray-100 flex items-center justify-center">
              <div className="text-center">
                <Utensils className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <span className="text-6xl font-serif font-bold text-navy-900">404</span>
              </div>
            </div>
            {/* Fork decoration */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-24 bg-gold-500/20 rounded-full transform -rotate-12"></div>
            {/* Knife decoration */}
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-24 bg-gold-500/20 rounded-full transform rotate-12"></div>
          </div>
        </div>

        {/* Message */}
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
          This page is off the menu
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or never existed in the first place.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button to="/" size="lg">
            <Home className="w-5 h-5 mr-2" />
            Go Home
          </Button>
          <Button to="/directory" variant="outline" size="lg">
            <Search className="w-5 h-5 mr-2" />
            Browse Restaurants
          </Button>
        </div>

        {/* Back Link */}
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center text-gray-500 hover:text-gold-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Go back to previous page
        </button>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">Looking for something specific?</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/" className="text-gold-600 hover:text-gold-700 hover:underline">
              Home
            </Link>
            <Link to="/directory" className="text-gold-600 hover:text-gold-700 hover:underline">
              Restaurant Directory
            </Link>
            <Link to="/about" className="text-gold-600 hover:text-gold-700 hover:underline">
              About Us
            </Link>
            <Link to="/resources" className="text-gold-600 hover:text-gold-700 hover:underline">
              Resources
            </Link>
            <Link to="/impact" className="text-gold-600 hover:text-gold-700 hover:underline">
              Our Impact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
