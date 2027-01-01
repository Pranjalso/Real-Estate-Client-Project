import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CheckCircle2,
  MapPin,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import { PROPERTIES, formatPrice } from "@/data/properties";
import { PropertyActions } from "@/components/property/PropertyActions";

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({
    id: property.id,
  }));
}

export default async function PropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { id } = await params;
  const property = PROPERTIES.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/properties"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E02424] hover:text-[#0F766E]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to properties
      </Link>

      <div className="mt-6 overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="relative h-72 w-full bg-[#FFEFF0] sm:h-96">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={property.imageUrl}
            alt={property.title}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-5 top-5 rounded-full bg-[#FF2D2D]/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[#FFE5E5]">
            For {property.listingType}
          </span>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-[#FFF8F8] px-2.5 py-1 text-xs font-semibold capitalize text-[#FF2D2D] ring-1 ring-[#E5E7EB]">
                {property.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#0F766E]/15 px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Details
              </span>
              <span className="flex items-center gap-1 text-sm text-[#6B7280]">
                <MapPin className="h-4 w-4 text-[#0F766E]" />
                {property.location}, {property.city}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold text-[#1E1E1E] sm:text-3xl">
              {property.title}
            </h1>

            <div className="mt-6 flex flex-wrap gap-6 border-y border-[#E5E7EB] py-4 text-sm font-medium text-[#1E1E1E]">
              <span className="flex items-center gap-2">
                <BedDouble className="h-5 w-5 text-[#0F766E]" />
                {property.bedrooms} Bedrooms
              </span>
              <span className="flex items-center gap-2">
                <Bath className="h-5 w-5 text-[#0F766E]" />
                {property.bathrooms} Bathrooms
              </span>
              <span className="flex items-center gap-2">
                <Maximize2 className="h-5 w-5 text-[#0F766E]" />
                {property.areaSqFt} sq.ft
              </span>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold text-[#1E1E1E]">
                Property Description
              </h2>
              <p className="mt-2 leading-relaxed text-[#6B7280]">
                {property.description}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold text-[#1E1E1E]">
                Amenities &amp; Facilities
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 text-sm text-[#1E1E1E]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Contact Box */}
          <div className="h-fit rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              {property.listingType === "rent" ? "Monthly Rent" : "Asking Price"}
            </p>
            <p className="mt-1 text-3xl font-bold text-[#FF2D2D]">
              {formatPrice(property.price, property.listingType)}
            </p>

            <PropertyActions
              propertyTitle={property.title}
              propertyId={property.id}
            />

            <p className="mt-4 text-center text-xs text-[#6B7280]">
              Direct inquiry • 2XPROPERTIES Verified
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
