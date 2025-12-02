import { ExternalLink, BadgeCheck } from 'lucide-react';

function RestaurantCard({ restaurant }) {
  const {
    name,
    tagline,
    cuisine,
    district,
    priceRange,
    isVerified,
    imageUrl,
    externalUrl,
    description
  } = restaurant;

  return (
    <a
      href={externalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-sm font-semibold text-navy-900">
          {priceRange}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name and Verified Badge */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-serif text-lg font-semibold text-navy-900 group-hover:text-gold-600 transition-colors">
            {name}
          </h3>
          {isVerified && (
            <BadgeCheck className="w-5 h-5 text-gold-500 flex-shrink-0" aria-label="Verified restaurant" />
          )}
        </div>

        {/* Tagline */}
        <p className="text-gold-600 text-sm italic mb-2">{tagline}</p>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-navy-900/10 text-navy-900">
            {cuisine}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gold-500/10 text-gold-700">
            {district}
          </span>
        </div>

        {/* Visit Link */}
        <div className="flex items-center text-sm text-gray-500 group-hover:text-gold-600 transition-colors">
          <span>Visit Website</span>
          <ExternalLink className="w-4 h-4 ml-1" />
        </div>
      </div>
    </a>
  );
}

export default RestaurantCard;
