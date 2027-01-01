import Link from "next/link";
import { BedDouble, Bath, Maximize2, MapPin } from "lucide-react";
import { Property } from "@/types/property";
import { formatPrice } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link
      href={`/properties/${property.id}`}
      className="group block overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#0F766E] hover:shadow-md"
    >
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.imageUrl}
          alt={property.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-[#FF2D2D]/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#FFE5E5]">
          For {property.listingType}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-xl font-bold text-[#FF2D2D]">
            {formatPrice(property.price, property.listingType)}
          </p>
          <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium capitalize text-slate-600">
            {property.category}
          </span>
        </div>

        <h3 className="mt-2 line-clamp-1 text-lg font-semibold text-slate-900">
          {property.title}
        </h3>

        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
          {property.location}, {property.city}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-slate-400" />
            {property.bedrooms} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4 text-slate-400" />
            {property.bathrooms} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize2 className="h-4 w-4 text-slate-400" />
            {property.areaSqFt} sq.ft
          </span>
        </div>
      </div>
    </Link>
  );
}
