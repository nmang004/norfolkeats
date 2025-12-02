import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { mockRestaurants, cuisineTypes, districts, priceRanges } from '../data/mockRestaurants';
import RestaurantCard from '../components/directory/RestaurantCard';
import FilterBar from '../components/directory/FilterBar';

function Directory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');

  const filteredRestaurants = useMemo(() => {
    return mockRestaurants.filter((restaurant) => {
      // Search filter
      const matchesSearch = searchQuery === '' ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.tagline.toLowerCase().includes(searchQuery.toLowerCase());

      // Cuisine filter
      const matchesCuisine = selectedCuisine === 'All' || restaurant.cuisine === selectedCuisine;

      // District filter
      const matchesDistrict = selectedDistrict === 'All' || restaurant.district === selectedDistrict;

      // Price filter
      const matchesPrice = selectedPrice === 'All' || restaurant.priceRange === selectedPrice;

      return matchesSearch && matchesCuisine && matchesDistrict && matchesPrice;
    });
  }, [searchQuery, selectedCuisine, selectedDistrict, selectedPrice]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCuisine('All');
    setSelectedDistrict('All');
    setSelectedPrice('All');
  };

  const hasActiveFilters = searchQuery !== '' || selectedCuisine !== 'All' || selectedDistrict !== 'All' || selectedPrice !== 'All';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-navy-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Norfolk Restaurant Directory
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Discover the flavors of our community. Every meal supports a local dream.
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search restaurants by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-colors"
            />
          </div>

          {/* Filter Bar */}
          <FilterBar
            cuisineTypes={cuisineTypes}
            districts={districts}
            priceRanges={priceRanges}
            selectedCuisine={selectedCuisine}
            selectedDistrict={selectedDistrict}
            selectedPrice={selectedPrice}
            onCuisineChange={setSelectedCuisine}
            onDistrictChange={setSelectedDistrict}
            onPriceChange={setSelectedPrice}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-navy-900">{filteredRestaurants.length}</span> restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Restaurant Grid */}
          {filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg mb-4">
                No restaurants found matching your criteria.
              </p>
              <button
                onClick={clearFilters}
                className="text-gold-600 hover:text-gold-700 font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Directory;
