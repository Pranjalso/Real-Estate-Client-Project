"use client";

import { Suspense, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "motion/react";
import {
  Bell,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { PROPERTIES } from "@/data/properties";
import { PropertyCard } from "@/components/property/PropertyCard";
import { SortOption, useSearchStore } from "@/store/useSearchStore";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

const notifySchema = z.object({
  contact: z
    .string()
    .min(10, "Enter a valid 10-digit mobile number or email")
    .max(60, "Too long"),
  channel: z.enum(["WhatsApp", "Email"]),
});

type NotifyFormValues = z.infer<typeof notifySchema>;

function FilterPanelContent() {
  const {
    purpose,
    propertyType,
    location,
    bhk,
    budget,
    minArea,
    maxArea,
    setFilter,
    resetFilters,
  } = useSearchStore();

  return (
    <div className="space-y-5 text-sm">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <h2 className="font-bold text-[#1E1E1E]">Filters</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#E02424] hover:text-[#0F766E]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear All
        </button>
      </div>

      {/* Purpose */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Purpose
        </label>
        <select
          value={purpose}
          onChange={(e) => setFilter("purpose", e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
        >
          <option value="">All Purposes</option>
          <option value="buy">Buy</option>
          <option value="rent">Rent</option>
          <option value="new-projects">New Projects</option>
          <option value="commercial">Commercial</option>
          <option value="agricultural">Agricultural</option>
        </select>
      </div>

      {/* Property Type */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Property Type
        </label>
        <select
          value={propertyType}
          onChange={(e) => setFilter("propertyType", e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
        >
          <option value="">All Types</option>
          <option value="apartment">Flat / Apartment</option>
          <option value="villa">Villa / Duplex</option>
          <option value="penthouse">Penthouse</option>
          <option value="studio">Studio</option>
          <option value="plot">Residential Plot</option>
        </select>
      </div>

      {/* Budget */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Budget
        </label>
        <select
          value={budget}
          onChange={(e) => setFilter("budget", e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
        >
          <option value="">Any Budget</option>
          <option value="0-50L">Up to ₹50 L</option>
          <option value="50L-1Cr">₹50 L – ₹1 Cr</option>
          <option value="1Cr+">₹1 Cr+</option>
        </select>
      </div>

      {/* BHK */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Bedrooms (BHK)
        </label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["1", "2", "3", "4", "4+"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter("bhk", bhk === item ? "" : item)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                bhk === item
                  ? "bg-[#FF2D2D] text-white"
                  : "border border-[#E5E7EB] bg-[#FFF8F8] text-[#1E1E1E] hover:bg-[#FFEFF0]"
              }`}
            >
              {item} BHK
            </button>
          ))}
        </div>
      </div>

      {/* Property Area */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Property Area (Sq. Ft.)
        </label>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            value={minArea}
            onChange={(e) => setFilter("minArea", e.target.value)}
            placeholder="Min"
            className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-xs text-[#1E1E1E] outline-none"
          />
          <input
            type="number"
            min={0}
            value={maxArea}
            onChange={(e) => setFilter("maxArea", e.target.value)}
            placeholder="Max"
            className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-xs text-[#1E1E1E] outline-none"
          />
        </div>
      </div>

      {/* Locality */}
      <div>
        <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
          Locality
        </label>
        <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2">
          <Search className="h-3.5 w-3.5 text-[#6B7280]" />
          <input
            type="text"
            value={location}
            onChange={(e) => setFilter("location", e.target.value)}
            placeholder="e.g. Kolar Road, MP Nagar..."
            className="w-full bg-transparent text-xs text-[#1E1E1E] outline-none placeholder:text-[#6B7280]"
          />
        </div>
      </div>
    </div>
  );
}

function PropertiesContent() {
  const searchParams = useSearchParams();
  const {
    purpose,
    propertyType,
    location,
    minArea,
    maxArea,
    bhk,
    budget,
    sortBy,
    setFilter,
    resetFilters,
  } = useSearchStore();

  // Sync URL params on initial load
  useEffect(() => {
    const q = searchParams.get("q");
    const p = searchParams.get("purpose");
    const t = searchParams.get("type");
    if (q !== null) setFilter("location", q);
    if (p !== null) setFilter("purpose", p);
    if (t !== null) setFilter("propertyType", t.toLowerCase());
  }, [searchParams, setFilter]);

  const { data: allProperties = PROPERTIES } = useQuery({
    queryKey: ["properties"],
    queryFn: async () => PROPERTIES,
    initialData: PROPERTIES,
  });

  const filteredProperties = useMemo(() => {
    const q = location.trim().toLowerCase();
    const list = allProperties.filter((property) => {
      if (purpose === "buy" && property.listingType !== "buy") return false;
      if (purpose === "rent" && property.listingType !== "rent") return false;
      if (
        propertyType &&
        !property.category.toLowerCase().includes(propertyType.toLowerCase())
      ) {
        return false;
      }
      if (bhk) {
        if (bhk === "4+" && property.bedrooms < 4) return false;
        if (bhk !== "4+" && property.bedrooms !== Number(bhk)) return false;
      }
      if (minArea && property.areaSqFt < Number(minArea)) return false;
      if (maxArea && property.areaSqFt > Number(maxArea)) return false;
      if (budget === "0-50L" && property.price > 5000000) return false;
      if (
        budget === "50L-1Cr" &&
        (property.price < 5000000 || property.price > 10000000)
      ) {
        return false;
      }
      if (budget === "1Cr+" && property.price < 10000000) return false;
      if (!q) return true;
      return (
        property.title.toLowerCase().includes(q) ||
        property.location.toLowerCase().includes(q) ||
        property.city.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "area-asc") return a.areaSqFt - b.areaSqFt;
      if (sortBy === "area-desc") return b.areaSqFt - a.areaSqFt;
      return 0;
    });
  }, [
    allProperties,
    purpose,
    propertyType,
    location,
    bhk,
    minArea,
    maxArea,
    budget,
    sortBy,
  ]);

  const {
    register,
    handleSubmit,
    reset: resetNotifyForm,
    formState: { errors },
  } = useForm<NotifyFormValues>({
    resolver: zodResolver(notifySchema),
    defaultValues: { channel: "WhatsApp", contact: "" },
  });

  const onNotifySubmit = (data: NotifyFormValues) => {
    toast.success(
      `We will notify you on ${data.channel} (${data.contact}) when matching properties are listed.`
    );
    resetNotifyForm();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Search Summary */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E1E1E]">
            Properties in Bhopal
          </h1>
          <p className="mt-0.5 text-sm text-[#6B7280]">
            Showing <span className="font-semibold text-[#1E1E1E]">{filteredProperties.length}</span> matching properties
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mobile Filter Drawer */}
          <Drawer>
            <DrawerTrigger className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-4 py-2 text-sm font-semibold text-[#FF2D2D] lg:hidden">
              <SlidersHorizontal className="h-4 w-4 text-[#0F766E]" />
              Filters
            </DrawerTrigger>
            <DrawerContent className="bg-[#FFF8F8] p-4">
              <DrawerHeader>
                <DrawerTitle className="text-[#1E1E1E]">
                  Filter Properties
                </DrawerTitle>
              </DrawerHeader>
              <div className="max-h-[70vh] overflow-y-auto px-2 pb-6">
                <FilterPanelContent />
              </div>
            </DrawerContent>
          </Drawer>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setFilter("sortBy", e.target.value as SortOption)}
            className="rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm font-medium text-[#1E1E1E] outline-none"
          >
            <option value="recommended">Sort: Recommended</option>
            <option value="recent">Recently Added</option>
            <option value="price-asc">Price – Low to High</option>
            <option value="price-desc">Price – High to Low</option>
            <option value="area-asc">Area – Low to High</option>
            <option value="area-desc">Area – High to Low</option>
          </select>
        </div>
      </div>

      {/* Main 3-Column Layout */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left Side: Scrollable Filter Panel (Desktop) */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
            <FilterPanelContent />
          </div>
        </aside>

        {/* Center: Property Listings */}
        <div className="lg:col-span-7">
          {filteredProperties.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </div>
          ) : (
            /* No Results Found */
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 text-center shadow-sm sm:p-12">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF8F8] text-[#0F766E]">
                <X className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#1E1E1E]">
                No properties found matching your search.
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Try clearing filters, increasing your budget, or expanding your
                location.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-xl bg-[#FF2D2D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#E02424]"
                >
                  Clear All Filters
                </button>
              </div>

              {/* Notify Me Form */}
              <form
                onSubmit={handleSubmit(onNotifySubmit)}
                className="mx-auto mt-8 max-w-md rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8] p-4 text-left"
              >
                <p className="flex items-center gap-2 text-sm font-semibold text-[#1E1E1E]">
                  <Bell className="h-4 w-4 text-[#0F766E]" />
                  Notify Me When Matching Properties Are Available
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <select
                    {...register("channel")}
                    className="rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#1E1E1E] outline-none"
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                  </select>
                  <input
                    type="text"
                    {...register("contact")}
                    placeholder="Mobile number or email..."
                    className="flex-1 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#1E1E1E] outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#FF2D2D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E02424]"
                  >
                    Notify Me
                  </button>
                </div>
                {errors.contact && (
                  <p className="mt-1.5 text-xs text-[#B91C1C]">
                    {errors.contact.message}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Right Side: Quick Links / People Also Searched For */}
        <aside className="hidden lg:col-span-2 lg:block">
          <div className="sticky top-20 space-y-5 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#FF2D2D]">
                Quick Links
              </h3>
              <p className="mt-1 text-[11px] font-semibold text-[#6B7280]">
                People also searched for
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#1E1E1E]">
                {[
                  { label: "Plots in Kolar Road", q: "Kolar Road" },
                  { label: "Flats in Arera Colony", q: "Arera Colony" },
                  { label: "Villas in Bawadiya Kalan", q: "Bawadiya Kalan" },
                  { label: "Homes in Ayodhya Bypass", q: "Ayodhya Bypass" },
                  { label: "Commercial in MP Nagar", q: "MP Nagar" },
                  { label: "Projects on Hoshangabad Rd", q: "Hoshangabad Road" },
                ].map((item) => (
                  <li key={item.q}>
                    <button
                      type="button"
                      onClick={() => setFilter("location", item.q)}
                      className="text-left text-[#6B7280] transition hover:text-[#FF2D2D] hover:underline"
                    >
                      • {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#6B7280] sm:px-6 lg:px-8">
          Loading properties...
        </div>
      }
    >
      <PropertiesContent />
    </Suspense>
  );
}
