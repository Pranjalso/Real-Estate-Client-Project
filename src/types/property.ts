export type ListingType = "buy" | "rent";

export type PropertyCategory = "apartment" | "villa" | "penthouse" | "studio";

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  listingType: ListingType;
  category: PropertyCategory;
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  imageUrl: string;
  featured: boolean;
  amenities: string[];
}
