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
  const recentlyAdded = PROPERTIES.slice(1, 4);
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

        {/* Light Scrim for Crisp Image & Readable Text */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/55" />

        {/* Hero Content & Smart Search Engine */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFE5E5]/40 bg-[#FF2D2D]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FFE5E5]">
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
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#1E1E1E] to-[#2B2B2B] p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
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
            className="shrink-0 rounded-xl bg-[#FF2D2D] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#E02424]"
          >
            Post Property Free
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="border-y border-[#E5E7EB] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
              Real Estate Services
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Everything you need for buying, renting, and managing property in Bhopal.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { title: "Builder Projects", badge: "New", href: "/properties?purpose=new-projects" },
              { title: "Sale Agreement", badge: "New", href: "/contact" },
              { title: "Home Loan", badge: "", href: "/contact" },
              { title: "Property Legal Services", badge: "", href: "/contact" },
              { title: "Home Interiors", badge: "Popular", href: "/contact" },
              { title: "NRI Property Desk", badge: "", href: "/contact" },
            ].map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative flex flex-col items-center justify-center rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8]/60 p-5 text-center transition hover:border-[#FF2D2D] hover:bg-white hover:shadow-md"
              >
                {service.badge && (
                  <span className="mb-2 rounded-full bg-[#FFE5E5] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF2D2D]">
                    {service.badge}
                  </span>
                )}
                <span className="text-sm font-semibold text-[#1E1E1E] group-hover:text-[#FF2D2D]">
                  {service.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Use Us */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
            Why Use Our Platform
          </h2>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Direct & Verified",
              desc: "Connect directly with verified owners and trusted local builders.",
            },
            {
              title: "Free Listing",
              desc: "Easy property listing process with quick WhatsApp & dashboard support.",
            },
            {
              title: "Shortlist Without Visit",
              desc: "Complete property details, area specs, and photos before you visit.",
            },
            {
              title: "Agreement & Legal Help",
              desc: "Assistance in drafting rental agreements, sale deeds, and paperwork.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 text-center shadow-sm"
            >
              <h3 className="text-base font-bold text-[#1E1E1E]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Business Assist Plan for Builders */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
              Business Assist Plan for Builders
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#1E1E1E]">
              Get in touch with us to sell or rent your projects
            </h2>
            <p className="mt-1.5 text-sm text-[#6B7280]">
              Dedicated builder desk for new launches, townships, and commercial spaces in Bhopal.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-xl bg-[#FF2D2D] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#E02424]"
          >
            Enquire Now
          </Link>
        </div>
      </section>

      {/* We Make A Difference (Impact Stats) */}
      <section className="border-y border-[#E5E7EB] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
            We Make A Difference
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              { value: "₹130 Cr+", label: "Brokerage Saved Monthly" },
              { value: "30 Lakh+", label: "Customers Connected Monthly" },
              { value: "2 Lakh+", label: "New Listings Monthly" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-[#FF2D2D] bg-[#FFF8F8] text-xl font-extrabold text-[#FF2D2D]">
                  {stat.value}
                </div>
                <p className="mt-3 text-sm font-semibold text-[#1E1E1E]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-[#1E1E1E] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">
            Our Customers Love Us
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              {
                name: "Shubham K.",
                title: "Helps us to find good properties",
                quote:
                  "The site really helped us find verified properties in the least amount of time without any hassle.",
              },
              {
                name: "Lisa D.",
                title: "It's a nice experience",
                quote:
                  "Great experience! They helped me find a new home to stay as I was relocating to Bhopal.",
              },
              {
                name: "Kishore R.",
                title: "Found a great place to stay",
                quote:
                  "Smooth coordination and genuine listings. What you see in the photos is what you get.",
              },
            ].map((review) => (
              <div
                key={review.name}
                className="rounded-2xl bg-white p-6 text-[#1E1E1E] shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold">{review.name}</span>
                  <span className="text-xs font-semibold text-[#0F766E]">★★★★★</span>
                </div>
                <h3 className="mt-3 text-sm font-bold">{review.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#E5E7EB] bg-white p-8 text-center shadow-sm sm:flex-row sm:p-10 sm:text-left">
          <div>
            <h2 className="text-2xl font-bold text-[#FF2D2D] sm:text-3xl">
              Find A New Home On The Go
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Download our app — where convenience is at your fingertips.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/properties"
              className="rounded-xl bg-[#1E1E1E] px-5 py-3 text-xs font-bold text-white transition hover:bg-black"
            >
              Get it on Google Play
            </Link>
            <Link
              href="/properties"
              className="rounded-xl bg-[#1E1E1E] px-5 py-3 text-xs font-bold text-white transition hover:bg-black"
            >
              Download on App Store
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
