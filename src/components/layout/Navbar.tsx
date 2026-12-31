"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Home, KeyRound, Menu, PlusCircle, Store, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const NAV_LINKS = [
  { label: "Buy", href: "/properties?purpose=buy", icon: Home },
  { label: "Rent", href: "/properties?purpose=rent", icon: KeyRound },
  { label: "New Launches", href: "/properties?purpose=new-projects", icon: Building2 },
  { label: "Commercial", href: "/properties?purpose=commercial", icon: Store },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#EBDDD1] bg-[#FFF8F1]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Company Logo */}
        <Link href="/" className="flex items-center gap-2.5 text-[#1E1B18]">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4A3020] text-[#FFC978] shadow-sm">
            <Building2 className="h-5 w-5" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-[#1E1B18]">
              2x property
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-[#7A6A5D]">
              Bhopal&apos;s PropTech
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-[#7A6A5D] md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="transition-colors hover:text-[#4A3020]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/post-property"
            className="rounded-xl border border-[#EBDDD1] bg-white px-4 py-2 text-sm font-semibold text-[#4A3020] transition hover:border-[#633F28] hover:bg-[#F7EBDD]"
          >
            Post Property
          </Link>
          <Link
            href="/login"
            className="rounded-xl bg-[#4A3020] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#633F28]"
          >
            Sign In
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-xl border border-[#EBDDD1] bg-white p-2 text-[#4A3020] md:hidden"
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
            className="absolute left-0 right-0 top-full z-50 border-b border-[#EBDDD1] bg-[#FFF8F1]/98 px-4 py-4 shadow-xl backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1.5 text-sm font-semibold text-[#1E1B18]">
              {NAV_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#F2994A] ring-1 ring-[#EBDDD1]">
                      <Icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </Link>
                );
              })}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#EBDDD1] pt-4">
                <Link
                  href="/post-property"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-xs font-bold text-[#4A3020] shadow-sm"
                >
                  <PlusCircle className="h-3.5 w-3.5 text-[#F2994A]" />
                  Post Property
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-[#4A3020] px-3 py-2.5 text-xs font-bold text-white shadow-sm"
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
