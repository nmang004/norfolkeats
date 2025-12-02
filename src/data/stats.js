/**
 * Impact statistics for the NRI website
 * Easy to update by volunteers - change numbers here and they update everywhere
 *
 * NOTE: Update these values regularly to reflect current impact
 * Last updated: November 2024
 */

export const impactStats = {
  // Main impact numbers
  restaurantsSupported: {
    value: 50,
    display: "50+",
    label: "Restaurants Supported",
    description: "Local restaurants brought online"
  },
  feesCharged: {
    value: 0,
    display: "$0",
    label: "Fees Charged",
    description: "Always free, forever"
  },
  localPercentage: {
    value: 100,
    display: "100%",
    label: "Local & Community-Driven",
    description: "By Norfolk, for Norfolk"
  },
  valueDelivered: {
    value: 75000,
    display: "$75,000+",
    label: "Estimated Value Delivered",
    description: "In digital services provided"
  }
};

// Homepage stats (subset)
export const homeStats = [
  { value: "50+", label: "Restaurants Supported" },
  { value: "$100K+", label: "in Digital Value Delivered" },
  { value: "100%", label: "Free for Owners" }
];

// Problem statistics (for About page)
export const problemStats = [
  {
    value: "60%",
    label: "of independent restaurants in Norfolk lack a professional web presence"
  },
  {
    value: "$50K+",
    label: "spent annually on digital marketing by large chains"
  },
  {
    value: "72%",
    label: "of diners search online before choosing where to eat"
  }
];

// Donation breakdown (for Resources page)
export const donationBreakdown = [
  { label: "Website Development & Hosting", percentage: 50, color: "bg-gold-500" },
  { label: "Marketing for Restaurants", percentage: 25, color: "bg-navy-900" },
  { label: "Community Events", percentage: 15, color: "bg-gold-400" },
  { label: "Operations", percentage: 10, color: "bg-navy-700" }
];

// Districts served
export const districtsServed = [
  "Downtown",
  "Ghent",
  "Ocean View",
  "Park Place",
  "Wards Corner",
  "Military Circle"
];

export default impactStats;
