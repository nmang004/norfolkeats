/**
 * Testimonials data for the NRI website
 * Easy to update by volunteers - just add/edit entries below
 */

export const testimonials = [
  {
    id: 1,
    quote: "Before NRI, we relied on word of mouth. Now customers find us online every day. It's changed everything for our family business.",
    authorName: "Maria Santos",
    authorTitle: "Owner, La Cocina Mexicana",
    authorImage: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&h=100&fit=crop&crop=face",
    restaurantId: "la-cocina-mexicana"
  },
  {
    id: 2,
    quote: "The NRI team made getting online so easy. I never thought I'd have a real website, but here we are. My grandkids can actually show their friends where grandma works!",
    authorName: "Dorothy Williams",
    authorTitle: "Owner, Soul Kitchen",
    authorImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face",
    restaurantId: "soul-kitchen-norfolk"
  },
  {
    id: 3,
    quote: "As a Vietnamese immigrant, I struggled to market my restaurant to the wider community. NRI gave us the tools to share our culture with all of Norfolk.",
    authorName: "Nguyen Tran",
    authorTitle: "Owner, Pho Saigon",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    restaurantId: "pho-saigon-norfolk"
  },
  {
    id: 4,
    quote: "We've been serving Norfolk since 1972. NRI helped us reach a whole new generation of BBQ lovers who found us through our new website.",
    authorName: "James 'Big Jim' Thompson",
    authorTitle: "Owner, Mama's BBQ Pit",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    restaurantId: "mamas-bbq-pit"
  },
  {
    id: 5,
    quote: "The digital divide was keeping us invisible. NRI leveled the playing field and now we compete with the big chains on Google searches.",
    authorName: "Anthony Russo",
    authorTitle: "Owner, Nonna's Trattoria",
    authorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
    restaurantId: "nonnas-trattoria"
  }
];

/**
 * Get a random testimonial
 */
export function getRandomTestimonial() {
  return testimonials[Math.floor(Math.random() * testimonials.length)];
}

/**
 * Get featured testimonials (first 3)
 */
export function getFeaturedTestimonials(count = 3) {
  return testimonials.slice(0, count);
}

export default testimonials;
