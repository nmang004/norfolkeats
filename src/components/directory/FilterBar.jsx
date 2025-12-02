import { X } from 'lucide-react';

function FilterBar({
  cuisineTypes,
  districts,
  priceRanges,
  selectedCuisine,
  selectedDistrict,
  selectedPrice,
  onCuisineChange,
  onDistrictChange,
  onPriceChange,
  onClearFilters,
  hasActiveFilters
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        {/* Cuisine Filter */}
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="cuisine-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Cuisine
          </label>
          <select
            id="cuisine-filter"
            value={selectedCuisine}
            onChange={(e) => onCuisineChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 bg-white"
          >
            {cuisineTypes.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        {/* District Filter */}
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="district-filter" className="block text-sm font-medium text-gray-700 mb-1">
            District
          </label>
          <select
            id="district-filter"
            value={selectedDistrict}
            onChange={(e) => onDistrictChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 bg-white"
          >
            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        {/* Price Filter */}
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="price-filter" className="block text-sm font-medium text-gray-700 mb-1">
            Price Range
          </label>
          <select
            id="price-filter"
            value={selectedPrice}
            onChange={(e) => onPriceChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-gold-500 bg-white"
          >
            {priceRanges.map((price) => (
              <option key={price.value} value={price.value}>
                {price.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-gray-500">Active filters:</span>

          {selectedCuisine !== 'All' && (
            <FilterTag
              label={selectedCuisine}
              onRemove={() => onCuisineChange('All')}
            />
          )}

          {selectedDistrict !== 'All' && (
            <FilterTag
              label={selectedDistrict}
              onRemove={() => onDistrictChange('All')}
            />
          )}

          {selectedPrice !== 'All' && (
            <FilterTag
              label={selectedPrice}
              onRemove={() => onPriceChange('All')}
            />
          )}

          <button
            onClick={onClearFilters}
            className="text-sm text-gold-600 hover:text-gold-700 font-medium ml-2"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}

function FilterTag({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-navy-900 text-white">
      {label}
      <button
        onClick={onRemove}
        className="hover:bg-white/20 rounded-full p-0.5 transition-colors"
        aria-label={`Remove ${label} filter`}
      >
        <X className="w-3 h-3" />
      </button>
    </span>
  );
}

export default FilterBar;
