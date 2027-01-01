import Link from "next/link";
import {
  ArrowRight,
  Building,
  Building2,
  CheckCircle2,
  Headphones,
  Home,
  LandPlot,
  MapPin,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/property/PropertyCard";
import { SmartSearchBar } from "@/components/search/SmartSearchBar";

const TRUST_HIGHLIGHTS = [
  { icon: ShieldCheck, label: "Verified Listings" },
  { icon: CheckCircle2, label: "Transparent Pricing" },
  { icon: Users, label: "Trusted Agents" },
  { icon: TrendingUp, label: "Real Market Insights" },
  { icon: Headphones, label: "Dedicated Support" },
];

const CATEGORIES = [
  { label: "Apartments", icon: Building, href: "/properties?type=Flat+%2F+Apartment" },
  { label: "Villas & Duplex", icon: Home, href: "/properties?type=Villa" },
  { label: "Residential Plots", icon: LandPlot, href: "/properties?type=Residential+Plot" },
  { label: "Commercial", icon: Building, href: "/properties?purpose=commercial" },
  { label: "New Launches", icon: Building2, href: "/properties?purpose=new-projects" },
];

const POPULAR_LOCATIONS = [
  { name: "Ayodhya Bypass", tag: "High Demand" },
  { name: "Kolar Road", tag: "Fast Growing" },
  { name: "Bawadiya Kalan", tag: "Premium Villas" },
  { name: "MP Nagar", tag: "Commercial Hub" },
  { name: "Arera Colony", tag: "Prime Residential" },
  { name: "Hoshangabad Road", tag: "New Projects" },
];

export default function HomePage() {
  const featuredProperties = PROPERTIES.filter((p) => p.featured);
  const recentlyAdded = PROPERTIES.slice(0, 3);
  const recommendedProperties = PROPERTIES.slice(3, 6);

  return (
    <div className="bg-transparent text-[#1E1E1E]">
      {/* Hero Section with Taj Bhopal Sunset Image */}
      <section className="relative flex min-h-[560px] items-center justify-center overflow-hidden py-16 sm:min-h-[620px] sm:py-24">
        {/* Background Images (Responsive Desktop + Mobile) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/bhopal-hero.jpg"
          alt="Taj Bhopal overlooking Upper Lake at sunset"
          className="absolute inset-0 hidden h-full w-full object-cover md:block"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/bhopal-hero-mobile.jpg"
          alt="Taj Bhopal overlooking Upper Lake at sunset"
          className="absolute inset-0 block h-full w-full object-cover md:hidden"
        />

        {/* Warm Bhopal Sunset Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1E1E]/70 via-[#FF2D2D]/55 to-[#1E1E1E]/80" />

        {/* Hero Content & Smart Search Engine */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFE5E5]/40 bg-[#FF2D2D]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FFE5E5] backdrop-blur-sm">
              Bhopal&apos;s Real Estate Platform
            </span>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
              Find Your Ideal Home in{" "}
              <span className="text-[#FFE5E5]">Bhopal</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#FFF8F8]/90 sm:text-base lg:text-lg">
              Discover verified apartments, duplexes, villas, and residential
              plots across Bhopal&apos;s premier neighborhoods.
            </p>
          </div>

          {/* Main 5-Element Smart Search Bar */}
          <div className="mt-8 sm:mt-10">
            <SmartSearchBar />
          </div>
        </div>
      </section>

      {/* Trust & Value Bar */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center justify-center gap-2.5 text-center sm:justify-start sm:text-left ${
                  idx === TRUST_HIGHLIGHTS.length - 1
                    ? "col-span-2 sm:col-span-1"
                    : ""
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF8F8] text-[#E02424] ring-1 ring-[#E5E7EB]">
                  <Icon className="h-4 w-4 text-[#0F766E]" />
                </span>
                <span className="text-xs font-semibold text-[#1E1E1E] sm:text-sm">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore by Category */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
              Explore by Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Browse properties tailored to your lifestyle in Bhopal.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#FF2D2D] transition hover:text-[#0F766E]"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.label}
                href={cat.href}
                className="group flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0F766E] hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF8F8] text-[#FF2D2D] transition group-hover:bg-[#FF2D2D] group-hover:text-[#FFE5E5]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-[#1E1E1E]">
                  {cat.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
              Featured Properties
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Handpicked residences with verified documentation and prime locations.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#FF2D2D] transition hover:text-[#0F766E]"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Popular Locations in Bhopal */}
      <section className="border-y border-[#E5E7EB] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
                Popular Locations in Bhopal
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Explore properties in Bhopal&apos;s most sought-after neighborhoods.
              </p>
            </div>
            <Link
              href="/properties"
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#FF2D2D] transition hover:text-[#0F766E]"
            >
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {POPULAR_LOCATIONS.map((loc) => (
              <Link
                key={loc.name}
                href={`/properties?q=${encodeURIComponent(loc.name)}`}
                className="group rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8] p-4 transition hover:-translate-y-0.5 hover:border-[#0F766E] hover:shadow-md"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0F766E] ring-1 ring-[#E5E7EB]">
                  <MapPin className="h-4 w-4" />
                </span>
                <p className="mt-3 text-sm font-bold text-[#1E1E1E] group-hover:text-[#FF2D2D]">
                  {loc.name}
                </p>
                <p className="mt-0.5 text-xs text-[#6B7280]">{loc.tag}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Added Properties */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
              Recently Added Properties
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Freshly listed homes and investments in Bhopal.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#FF2D2D] transition hover:text-[#0F766E]"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentlyAdded.map((property) => (
            <PropertyCard key={`recent-${property.id}`} property={property} />
          ))}
        </div>
      </section>

      {/* Recommended Properties */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
              Recommended for You
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Curated properties matching high-demand preferences.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#FF2D2D] transition hover:text-[#0F766E]"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendedProperties.map((property) => (
            <PropertyCard key={`rec-${property.id}`} property={property} />
          ))}
        </div>
      </section>

      {/* Promotional Seller CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#FF2D2D] to-[#E02424] p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FFE5E5]">
              For Owners, Builders &amp; Agents
            </span>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Own a Property in Bhopal? List It Today.
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#FFF8F8]/85">
              Reach verified buyers across Bhopal with transparent valuation,
              site visit coordination, and end-to-end transaction support.
            </p>
          </div>
          <Link
            href="/post-property"
            className="shrink-0 rounded-xl bg-[#FFE5E5] px-6 py-3 text-sm font-bold text-[#FF2D2D] shadow-sm transition hover:bg-[#0F766E] hover:text-white"
          >
            Post Property Free
          </Link>
        </div>
      </section>
    </div>
  );
}
