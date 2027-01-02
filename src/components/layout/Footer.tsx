import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const EXPLORE_LINKS = [
  { label: "Buy Property", href: "/properties?purpose=buy" },
  { label: "Rent Property", href: "/properties?purpose=rent" },
  { label: "New Launches", href: "/properties?purpose=new-projects" },
  { label: "Commercial", href: "/properties?purpose=commercial" },
  { label: "Post Property", href: "/post-property" },
];

const POPULAR_LOCATIONS = [
  "Ayodhya Bypass",
  "Kolar Road",
  "Bawadiya Kalan",
  "MP Nagar",
  "Arera Colony",
  "Hoshangabad Road",
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact & Support", href: "/contact" },
  { label: "FAQs", href: "/faq" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export function Footer() {
  return (
    <footer className="bg-[#1E1E1E] text-[#FFF8F8]">
      {/* Top Accent */}
      <div className="h-1 w-full bg-gradient-to-r from-[#FF2D2D] via-[#0F766E] to-[#FF2D2D]" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
          {/* Brand (Full width on mobile) */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/2x-logo.jpg"
                alt="2XPROPERTIES"
                className="h-11 w-11 rounded-full object-cover shadow-sm"
              />
              <span className="text-lg font-extrabold tracking-tight text-white">
                2XPROPERTIES
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FFF8F8]/80">
              Bhopal&apos;s trusted real estate platform for verified
              apartments, duplexes, villas, plots, and commercial properties.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#FFE5E5]">
              Explore
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#FFF8F8]/85">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#FFE5E5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Bhopal Locations */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#FFE5E5]">
              Popular Locations
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#FFF8F8]/85">
              {POPULAR_LOCATIONS.map((loc) => (
                <li key={loc}>
                  <Link
                    href={`/properties?q=${encodeURIComponent(loc)}`}
                    className="transition hover:text-[#FFE5E5]"
                  >
                    {loc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Contact (Full width on mobile) */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#FFE5E5]">
              Company &amp; Support
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#FFF8F8]/85 lg:grid-cols-1">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-[#FFE5E5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 rounded-2xl bg-[#2A2A2A] p-3.5 text-xs text-[#FFF8F8]/90">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFE5E5]" />
                MP Nagar Zone II, Bhopal, M.P.
              </p>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 transition hover:text-[#FFE5E5]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#FFE5E5]" />
                +91 98765 43210
              </a>
              <a
                href="mailto:support@2xproperty.com"
                className="flex items-center gap-2 transition hover:text-[#FFE5E5]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#FFE5E5]" />
                support@2xproperty.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#333333] pt-6 text-center text-xs text-[#FFF8F8]/70 sm:flex-row sm:text-left">
          <p>© 2026 2XPROPERTIES. All rights reserved.</p>
          <p>Verified &amp; Transparent Real Estate</p>
        </div>
      </div>
    </footer>
  );
}
