"use client";

import { useState } from "react";
import Link from "next/link";
import { List, MapPin } from "lucide-react";
import { PROPERTIES, formatPrice } from "@/data/properties";

export default function MapDiscoveryPage() {
  const [selectedId, setSelectedId] = useState(PROPERTIES[0]?.id ?? "");
  const selected = PROPERTIES.find((p) => p.id === selectedId) ?? PROPERTIES[0];

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 pb-12 text-[#1E1E1E]">
      <div className="border-b border-[#E5E7EB] bg-white py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-bold">Explore Properties on Map</h1>
            <p className="text-xs text-[#6B7280]">
              Click any price marker to preview property details in Bhopal.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold text-[#1E1E1E] hover:bg-[#FFF8F8]"
          >
            <List className="h-4 w-4 text-[#0F766E]" />
            Switch to List View
          </Link>
        </div>
      </div>

      <div className="mx-auto mt-6 grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Interactive Map Area */}
        <div className="relative min-h-[380px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#E6F4F1] via-[#F3F4F6] to-[#FFE5E5]/40 p-6 shadow-sm lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold shadow-sm">
              Bhopal Interactive Map
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-3">
            {PROPERTIES.map((p) => {
              const active = p.id === selected?.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`flex items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-extrabold shadow-md transition ${
                    active
                      ? "scale-105 bg-[#FF2D2D] text-white"
                      : "bg-white text-[#1E1E1E] hover:bg-[#FFE5E5]"
                  }`}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  {formatPrice(p.price, p.listingType)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Property Preview */}
        {selected && (
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm lg:col-span-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.imageUrl}
              alt={selected.title}
              className="h-48 w-full rounded-xl object-cover"
            />
            <p className="mt-4 text-xl font-extrabold text-[#FF2D2D]">
              {formatPrice(selected.price, selected.listingType)}
            </p>
            <h2 className="mt-1 text-base font-bold text-[#1E1E1E]">
              {selected.title}
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              {selected.location}, {selected.city} • {selected.areaSqFt} sq.ft.
            </p>
            <div className="mt-5 flex gap-2">
              <Link
                href={`/properties/${selected.id}`}
                className="flex-1 rounded-xl bg-[#FF2D2D] py-2.5 text-center text-xs font-bold text-white hover:bg-[#E02424]"
              >
                View Details
              </Link>
              <Link
                href="/contact"
                className="flex-1 rounded-xl border border-[#E5E7EB] py-2.5 text-center text-xs font-bold text-[#1E1E1E] hover:bg-[#FFF8F8]"
              >
                Contact Seller
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
