import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BedDouble,
  Bath,
  Calendar,
  Compass,
  Eye,
  Heart,
  Home,
  MapPin,
  Maximize2,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PROPERTIES, formatPrice } from "@/data/properties";
import { PropertyCard } from "@/components/property/PropertyCard";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: p.id }));
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = PROPERTIES.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  const pricePerSqFt = Math.round(property.price / Math.max(property.areaSqFt, 1));
  const similarProperties = PROPERTIES.filter((p) => p.id !== property.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#FFF8F8]/50 pb-16 text-[#1E1E1E]">
      {/* Top Summary Bar */}
      <div className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] text-[#FF2D2D]">
              <Home className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#1E1E1E] sm:text-xl">
                {property.title}
              </h1>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-[#6B7280]">
                <MapPin className="h-3.5 w-3.5 text-[#FF2D2D]" />
                {property.location}, {property.city}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-[#E5E7EB] pt-3 lg:border-t-0 lg:pt-0">
            <div>
              <p className="text-lg font-extrabold text-[#1E1E1E]">
                {formatPrice(property.price, property.listingType)}
              </p>
              <p className="text-[11px] font-medium text-[#0F766E]">
                Price Negotiable
              </p>
            </div>
            <div className="h-8 w-px bg-[#E5E7EB]" />
            <div>
              <p className="text-base font-bold text-[#1E1E1E]">
                ₹{pricePerSqFt.toLocaleString("en-IN")}
              </p>
              <p className="text-[11px] text-[#6B7280]">per sq. ft.</p>
            </div>
            <div className="h-8 w-px bg-[#E5E7EB]" />
            <div>
              <p className="text-base font-bold text-[#1E1E1E]">
                {property.areaSqFt.toLocaleString("en-IN")} sq. ft.
              </p>
              <p className="text-[11px] text-[#6B7280]">Super Built-up Area</p>
            </div>
            <Link
              href="/contact"
              className="rounded-lg bg-[#FF2D2D] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#E02424]"
            >
              Apply Loan
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#6B7280]">
          <Link href="/" className="hover:text-[#FF2D2D]">
            Home
          </Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-[#FF2D2D]">
            Properties in {property.city}
          </Link>
          <span>/</span>
          <Link
            href={`/properties?q=${encodeURIComponent(property.location)}`}
            className="hover:text-[#FF2D2D]"
          >
            {property.location}
          </Link>
          <span>/</span>
          <span className="font-medium text-[#1E1E1E]">Property Details</span>
        </nav>

        {/* Gallery + Right Specs Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* 3-Photo Gallery */}
          <div className="grid gap-2 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm sm:grid-cols-3 lg:col-span-7">
            <div className="relative h-64 overflow-hidden rounded-xl sm:col-span-2 sm:h-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={property.imageUrl}
                alt={property.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
                Photos
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-1">
              <div className="relative h-32 overflow-hidden rounded-xl sm:h-[156px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={property.imageUrl}
                  alt={`${property.title} view 2`}
                  className="h-full w-full object-cover brightness-95"
                />
              </div>
              <div className="relative h-32 overflow-hidden rounded-xl sm:h-[156px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={property.imageUrl}
                  alt={`${property.title} view 3`}
                  className="h-full w-full object-cover brightness-90"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm font-bold text-white">
                  +2 Photos
                </div>
              </div>
            </div>
          </div>

          {/* Right Specs Grid + CTAs */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-[#E5E7EB] p-3">
                <p className="font-bold text-[#1E1E1E] capitalize">{property.category}</p>
                <p className="mt-0.5 text-[#6B7280]">Property Type</p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] p-3">
                <p className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                  <Compass className="h-3.5 w-3.5 text-[#0F766E]" /> East / North
                </p>
                <p className="mt-0.5 text-[#6B7280]">Facing</p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] p-3">
                <p className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                  <BedDouble className="h-3.5 w-3.5 text-[#0F766E]" /> {property.bedrooms} BHK
                </p>
                <p className="mt-0.5 text-[#6B7280]">Configuration</p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] p-3">
                <p className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                  <Bath className="h-3.5 w-3.5 text-[#0F766E]" /> {property.bathrooms} Baths
                </p>
                <p className="mt-0.5 text-[#6B7280]">Bathrooms</p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] p-3">
                <p className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                  <Maximize2 className="h-3.5 w-3.5 text-[#0F766E]" /> {property.areaSqFt} sq.ft.
                </p>
                <p className="mt-0.5 text-[#6B7280]">Built-up Area</p>
              </div>
              <div className="rounded-xl border border-[#E5E7EB] p-3">
                <p className="flex items-center gap-1 font-bold text-[#1E1E1E]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" /> Freehold
                </p>
                <p className="mt-0.5 text-[#6B7280]">Ownership</p>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <Link
                href="/contact"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0D655E]"
              >
                <Phone className="h-4 w-4" />
                Get Owner Details
              </Link>
              <Link
                href="/contact"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FF2D2D] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#E02424]"
              >
                <Calendar className="h-4 w-4" />
                Schedule Visit
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content + Right Sidebar */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {/* Overview */}
            <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h2 className="border-b border-[#E5E7EB] pb-3 text-lg font-bold text-[#1E1E1E]">
                Overview
              </h2>
              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div className="flex justify-between border-b border-[#F3F4F6] pb-2">
                  <span className="text-[#6B7280]">Listing Type</span>
                  <span className="font-semibold capitalize">{property.listingType}</span>
                </div>
                <div className="flex justify-between border-b border-[#F3F4F6] pb-2">
                  <span className="text-[#6B7280]">Gated Security</span>
                  <span className="font-semibold">Yes</span>
                </div>
                <div className="flex justify-between border-b border-[#F3F4F6] pb-2">
                  <span className="text-[#6B7280]">Water Supply</span>
                  <span className="font-semibold">Municipal &amp; Borewell</span>
                </div>
                <div className="flex justify-between border-b border-[#F3F4F6] pb-2">
                  <span className="text-[#6B7280]">Power Backup</span>
                  <span className="font-semibold">Available</span>
                </div>
              </div>
            </section>

            {/* Services */}
            <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h2 className="border-b border-[#E5E7EB] pb-3 text-lg font-bold text-[#1E1E1E]">
                Property Services
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {[
                  "Check Loan Eligibility",
                  "Seek Legal Services",
                  "Create Agreement",
                ].map((service) => (
                  <Link
                    key={service}
                    href="/contact"
                    className="flex flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#FFF8F8]/60 p-4 text-center text-xs font-semibold text-[#1E1E1E] transition hover:border-[#FF2D2D] hover:text-[#FF2D2D]"
                  >
                    <Sparkles className="mb-2 h-5 w-5 text-[#0F766E]" />
                    {service}
                  </Link>
                ))}
              </div>
            </section>

            {/* Description */}
            <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h2 className="border-b border-[#E5E7EB] pb-3 text-lg font-bold text-[#1E1E1E]">
                Description
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                {property.description}
              </p>
              {property.amenities.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-1 text-xs font-medium text-[#1E1E1E]"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              )}
            </section>

            {/* Neighbourhood */}
            <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <h2 className="border-b border-[#E5E7EB] pb-3 text-lg font-bold text-[#1E1E1E]">
                Neighbourhood
              </h2>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <span className="text-xs font-semibold text-[#6B7280]">
                  Your Location — {property.location}, {property.city}
                </span>
                <div className="flex flex-1 gap-2">
                  <input
                    type="text"
                    placeholder="Type in place to get direction"
                    className="w-full rounded-lg border border-[#E5E7EB] px-3 py-2 text-xs outline-none focus:border-[#FF2D2D]"
                  />
                  <Link
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${property.location}, ${property.city}`
                    )}`}
                    target="_blank"
                    className="shrink-0 rounded-lg border border-[#FF2D2D] px-4 py-2 text-xs font-bold text-[#FF2D2D] transition hover:bg-[#FF2D2D] hover:text-white"
                  >
                    Get Directions
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar: Activity + Similar Properties */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold text-[#1E1E1E]">
                Activity On This Property
              </h3>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#FFF8F8] p-3">
                  <Eye className="mx-auto h-4 w-4 text-[#0F766E]" />
                  <p className="mt-1 text-base font-bold text-[#1E1E1E]">169</p>
                  <p className="text-[11px] text-[#6B7280]">Unique Views</p>
                </div>
                <div className="rounded-xl bg-[#FFF8F8] p-3">
                  <Heart className="mx-auto h-4 w-4 text-[#FF2D2D]" />
                  <p className="mt-1 text-base font-bold text-[#1E1E1E]">12</p>
                  <p className="text-[11px] text-[#6B7280]">Shortlists</p>
                </div>
                <div className="rounded-xl bg-[#FFF8F8] p-3">
                  <MessageSquare className="mx-auto h-4 w-4 text-[#0F766E]" />
                  <p className="mt-1 text-base font-bold text-[#1E1E1E]">5</p>
                  <p className="text-[11px] text-[#6B7280]">Contacted</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#1E1E1E]">
                Similar Properties
              </h3>
              {similarProperties.map((sim) => (
                <PropertyCard key={sim.id} property={sim} />
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
