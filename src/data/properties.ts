import { Property } from "@/types/property";

export const PROPERTIES: Property[] = [
  {
    id: "prop-1",
    title: "Skyline Crest Luxury Apartment",
    description:
      "Sun-drenched 3 BHK corner residence with panoramic city views, modular kitchen, private balcony, and 24/7 concierge.",
    price: 24500000,
    listingType: "buy",
    category: "apartment",
    location: "Arera Colony",
    city: "Bhopal",
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 1850,
    imageUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    amenities: ["Swimming Pool", "Gym", "Covered Parking", "24/7 Security"],
  },
  {
    id: "prop-2",
    title: "Palm Grove Independent Villa",
    description:
      "Gated 4 BHK villa surrounded by lush greenery, featuring a private lawn, double-height living room, and home office.",
    price: 42000000,
    listingType: "buy",
    category: "villa",
    location: "Kolar Road",
    city: "Bhopal",
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3400,
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    amenities: ["Private Garden", "Clubhouse", "Solar Power", "EV Charging"],
  },
  {
    id: "prop-3",
    title: "The Aurelia Penthouse Suite",
    description:
      "Ultra-modern duplex penthouse with a private terrace lounge, smart home automation, and direct elevator access.",
    price: 165000,
    listingType: "rent",
    category: "penthouse",
    location: "Ayodhya Bypass",
    city: "Bhopal",
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 4100,
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    amenities: ["Private Terrace", "Smart Home", "Spa & Sauna", "Valet"],
  },
  {
    id: "prop-4",
    title: "Minimalist Urban Studio",
    description:
      "Fully furnished studio apartment ideal for young professionals, walking distance from metro and tech parks.",
    price: 38000,
    listingType: "rent",
    category: "studio",
    location: "Bawadiya Kalan",
    city: "Bhopal",
    bedrooms: 1,
    bathrooms: 1,
    areaSqFt: 620,
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    amenities: ["High-Speed Wi-Fi", "Co-working Lounge", "Power Backup"],
  },
  {
    id: "prop-5",
    title: "Emerald Heights 2 BHK",
    description:
      "Well-ventilated 2 BHK apartment in a family-friendly township with landscaped parks and children's play area.",
    price: 11800000,
    listingType: "buy",
    category: "apartment",
    location: "MP Nagar",
    city: "Bhopal",
    bedrooms: 2,
    bathrooms: 2,
    areaSqFt: 1180,
    imageUrl:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    amenities: ["Kids Play Area", "Jogging Track", "CCTV", "Clubhouse"],
  },
  {
    id: "prop-6",
    title: "Sea Breeze Coastal Residence",
    description:
      "Spacious 3 BHK sea-facing apartment available for long-term lease with Italian marble flooring and modular wardrobes.",
    price: 110000,
    listingType: "rent",
    category: "apartment",
    location: "Hoshangabad Road",
    city: "Bhopal",
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2050,
    imageUrl:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    amenities: ["Sea View", "Infinity Pool", "2 Car Parks", "Concierge"],
  },
];

export function formatPrice(price: number, listingType: "buy" | "rent"): string {
  if (listingType === "rent") {
    return `₹${price.toLocaleString("en-IN")}/mo`;
  }
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  }
  return `₹${(price / 100000).toFixed(2)} L`;
}
