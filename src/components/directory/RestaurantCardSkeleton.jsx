import Skeleton from '../common/Skeleton';

/**
 * Loading skeleton for RestaurantCard
 * Matches the exact structure of the actual card
 */
function RestaurantCardSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Image Skeleton */}
      <Skeleton.Image aspectRatio="video" />

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title and Badge */}
        <div className="flex items-start justify-between gap-2">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-5 w-5 rounded-full" />
        </div>

        {/* Tagline */}
        <Skeleton className="h-4 w-1/2" />

        {/* Description */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>

        {/* Tags */}
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>

        {/* Link */}
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
}

/**
 * Grid of skeleton cards for loading state
 */
function RestaurantGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <RestaurantCardSkeleton key={index} />
      ))}
    </div>
  );
}

RestaurantCardSkeleton.Grid = RestaurantGridSkeleton;

export default RestaurantCardSkeleton;
