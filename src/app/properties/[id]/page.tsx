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
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#633F28] hover:text-[#F2994A]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to properties
      </Link>

      <div className="mt-6 overflow-hidden rounded-3xl border border-[#EBDDD1] bg-white shadow-sm">
        <div className="relative h-72 w-full bg-[#F7EBDD] sm:h-96">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={property.imageUrl}
            alt={property.title}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-5 top-5 rounded-full bg-[#4A3020]/90 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-[#FFC978]">
            For {property.listingType}
          </span>
        </div>

        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-[#FFF8F1] px-2.5 py-1 text-xs font-semibold capitalize text-[#4A3020] ring-1 ring-[#EBDDD1]">
                {property.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#6F8F72]/15 px-2.5 py-1 text-xs font-semibold text-[#6F8F72]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Details
              </span>
              <span className="flex items-center gap-1 text-sm text-[#7A6A5D]">
                <MapPin className="h-4 w-4 text-[#F2994A]" />
                {property.location}, {property.city}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold text-[#1E1B18] sm:text-3xl">
              {property.title}
            </h1>

            <div className="mt-6 flex flex-wrap gap-6 border-y border-[#EBDDD1] py-4 text-sm font-medium text-[#1E1B18]">
              <span className="flex items-center gap-2">
                <BedDouble className="h-5 w-5 text-[#F2994A]" />
                {property.bedrooms} Bedrooms
              </span>
              <span className="flex items-center gap-2">
                <Bath className="h-5 w-5 text-[#F2994A]" />
                {property.bathrooms} Bathrooms
              </span>
              <span className="flex items-center gap-2">
                <Maximize2 className="h-5 w-5 text-[#F2994A]" />
                {property.areaSqFt} sq.ft
              </span>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold text-[#1E1B18]">
                Property Description
              </h2>
              <p className="mt-2 leading-relaxed text-[#7A6A5D]">
                {property.description}
              </p>
            </div>

            <div className="mt-6">
              <h2 className="text-lg font-semibold text-[#1E1B18]">
                Amenities &amp; Facilities
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 text-sm text-[#1E1B18]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6F8F72]" />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Contact Box */}
          <div className="h-fit rounded-2xl border border-[#EBDDD1] bg-[#FFF8F1] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5D]">
              {property.listingType === "rent" ? "Monthly Rent" : "Asking Price"}
            </p>
            <p className="mt-1 text-3xl font-bold text-[#4A3020]">
              {formatPrice(property.price, property.listingType)}
            </p>

            <PropertyActions
              propertyTitle={property.title}
              propertyId={property.id}
            />

            <p className="mt-4 text-center text-xs text-[#7A6A5D]">
              Direct inquiry • Nivaas Bhopal Verified
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
