"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Building2,
  ChevronDown,
  Home,
  KeyRound,
  Menu,
  PlusCircle,
  Store,
  User,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const NAV_LINKS = [
  { label: "Buy", href: "/properties?purpose=buy", icon: Home },
  { label: "Rent", href: "/properties?purpose=rent", icon: KeyRound },
  { label: "New Launches", href: "/properties?purpose=new-projects", icon: Building2 },
  { label: "Commercial", href: "/properties?purpose=commercial", icon: Store },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-[#FFF8F8]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Company Logo */}
        <Link href="/" className="flex items-center gap-2.5 text-[#1E1E1E]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/2x-logo.jpg"
            alt="2XPROPERTIES"
            className="h-11 w-11 rounded-full object-cover shadow-sm"
          />
          <span className="text-lg font-extrabold tracking-tight text-[#1E1E1E]">
            PROPERTIES
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#6B7280] md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-[#FF2D2D]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="relative hidden items-center gap-3 md:flex">
          <Link
            href="/post-property"
            className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-semibold text-[#FF2D2D] transition hover:border-[#E02424] hover:bg-[#FFEFF0]"
          >
            Post Property
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-[#FF2D2D] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E02424]"
          >
            Sign In
          </Link>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((p) => !p);
                setMenuOpen(false);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-sm font-medium text-[#1E1E1E] transition hover:bg-[#FFF8F8]"
            >
              <User className="h-4 w-4 text-[#0F766E]" />
              <span>Account</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#6B7280]" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-[#E5E7EB] bg-white py-2 shadow-xl">
                {[
                  { label: "Profile", href: "/dashboard" },
                  { label: "My Chats", href: "/dashboard" },
                  { label: "My Residential Plan", href: "/dashboard" },
                  { label: "My Commercial Plan", href: "/dashboard" },
                  { label: "My Dashboard", href: "/dashboard" },
                  { label: "My Listing", href: "/dashboard" },
                  { label: "My Rental Agreements", href: "/dashboard" },
                  { label: "Sign Out", href: "/login" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setProfileOpen(false)}
                    className="block border-b border-[#F3F4F6] px-4 py-2.5 text-sm text-[#1E1E1E] transition last:border-b-0 hover:bg-[#FFF8F8] hover:text-[#FF2D2D]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Hamburger Menu Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMenuOpen((p) => !p);
                setProfileOpen(false);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-sm font-medium text-[#1E1E1E] transition hover:bg-[#FFF8F8]"
            >
              <Menu className="h-4 w-4 text-[#1E1E1E]" />
              <span>Menu</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 max-h-[75vh] w-64 overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white py-2 shadow-xl">
                {[
                  { label: "Post Your Property", href: "/post-property" },
                  { label: "Rental Agreement", href: "/contact" },
                  { label: "Painting & Cleaning", href: "/contact" },
                  { label: "Packers and Movers", href: "/contact" },
                  { label: "Refer & Earn", href: "/contact" },
                  { label: "Rent Receipts", href: "/contact" },
                  { label: "Tenant Plans", href: "/properties?purpose=rent" },
                  { label: "Owner Plans", href: "/post-property" },
                  { label: "Buyer Plans", href: "/properties?purpose=buy" },
                  { label: "Seller Plans", href: "/post-property" },
                  { label: "Commercial Plans", href: "/properties?purpose=commercial" },
                  { label: "Careers", href: "/about" },
                  { label: "Corporate Enquiry", href: "/contact" },
                  { label: "Blog", href: "/about" },
                  { label: "Contact Us", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-[#F3F4F6] px-4 py-2.5 text-sm text-[#1E1E1E] transition last:border-b-0 hover:bg-[#FFF8F8] hover:text-[#FF2D2D]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-xl border border-[#E5E7EB] bg-white p-2 text-[#FF2D2D] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Overlay Menu (does not push page content down) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-0 right-0 top-full z-50 border-b border-[#E5E7EB] bg-[#FFF8F8]/98 px-4 py-4 shadow-xl backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1.5 text-sm font-semibold text-[#1E1E1E]">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0F766E] ring-1 ring-[#E5E7EB]">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-2 border-t border-[#E5E7EB] pt-2">
                <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                  Account &amp; Services
                </p>
                <div className="grid grid-cols-2 gap-1 text-xs font-semibold">
                  {[
                    { label: "Buyer Dashboard", href: "/dashboard" },
                    { label: "Seller Dashboard", href: "/seller-dashboard" },
                    { label: "Plans", href: "/plans" },
                    { label: "Services", href: "/services" },
                    { label: "Map View", href: "/map" },
                    { label: "Valuation", href: "/valuation" },
                    { label: "Notifications", href: "/notifications" },
                    { label: "Contact Us", href: "/contact" },
                  ].map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-2 text-[#1E1E1E] transition hover:bg-white hover:text-[#FF2D2D]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#E5E7EB] pt-4">
                <Link
                  href="/post-property"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-xs font-bold text-[#FF2D2D] shadow-sm"
                >
                  <PlusCircle className="h-3.5 w-3.5 text-[#0F766E]" />
                  Post Property
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-[#FF2D2D] px-3 py-2.5 text-xs font-bold text-white shadow-sm"
                >
                  Sign In
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
