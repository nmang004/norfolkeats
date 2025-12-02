export const mockRestaurants = [
  {
    id: "soul-kitchen-norfolk",
    name: "Soul Kitchen",
    tagline: "Where every plate tells a story",
    cuisine: "Soul Food",
    district: "Park Place",
    priceRange: "$$",
    isVerified: true,
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "Family recipes passed down through generations, serving Norfolk since 1985."
  },
  {
    id: "bay-harbor-seafood",
    name: "Bay Harbor Seafood",
    tagline: "Fresh from the Chesapeake",
    cuisine: "Seafood",
    district: "Ocean View",
    priceRange: "$$$",
    isVerified: true,
    imageUrl: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "Daily catches and waterfront dining with stunning bay views."
  },
  {
    id: "caribbean-breeze",
    name: "Caribbean Breeze",
    tagline: "Island flavors, Norfolk soul",
    cuisine: "Caribbean",
    district: "Wards Corner",
    priceRange: "$$",
    isVerified: false,
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "Authentic Jamaican and Trinidadian cuisine bringing tropical warmth to Virginia."
  },
  {
    id: "pho-saigon-norfolk",
    name: "Pho Saigon",
    tagline: "A taste of Vietnam",
    cuisine: "Vietnamese",
    district: "Military Circle",
    priceRange: "$",
    isVerified: true,
    imageUrl: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "Traditional Vietnamese pho and banh mi made with love and authentic ingredients."
  },
  {
    id: "mamas-bbq-pit",
    name: "Mama's BBQ Pit",
    tagline: "Low and slow since 1972",
    cuisine: "BBQ",
    district: "Park Place",
    priceRange: "$",
    isVerified: true,
    imageUrl: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "Award-winning smoked meats and homemade sides that keep locals coming back."
  },
  {
    id: "la-cocina-mexicana",
    name: "La Cocina Mexicana",
    tagline: "Sabor auténtico de México",
    cuisine: "Mexican",
    district: "Ghent",
    priceRange: "$$",
    isVerified: false,
    imageUrl: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "Family-owned taqueria serving recipes from Oaxaca for over 20 years."
  },
  {
    id: "downtown-diner",
    name: "Downtown Diner",
    tagline: "Classic American comfort",
    cuisine: "American",
    district: "Downtown",
    priceRange: "$",
    isVerified: true,
    imageUrl: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "A Norfolk staple serving breakfast all day and the best burgers in town."
  },
  {
    id: "nonnas-trattoria",
    name: "Nonna's Trattoria",
    tagline: "Mangia bene, vivi bene",
    cuisine: "Italian",
    district: "Ghent",
    priceRange: "$$$",
    isVerified: true,
    imageUrl: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=400&h=300&fit=crop",
    externalUrl: "https://example.com",
    description: "Handmade pasta and wood-fired pizzas in a cozy neighborhood setting."
  }
];

export const cuisineTypes = [
  "All",
  "Soul Food",
  "Seafood",
  "Caribbean",
  "Mexican",
  "Vietnamese",
  "Italian",
  "American",
  "BBQ"
];

export const districts = [
  "All",
  "Downtown",
  "Ghent",
  "Ocean View",
  "Park Place",
  "Wards Corner",
  "Military Circle"
];

export const priceRanges = [
  { value: "All", label: "All Prices" },
  { value: "$", label: "$ - Budget" },
  { value: "$$", label: "$$ - Moderate" },
  { value: "$$$", label: "$$$ - Upscale" }
];
