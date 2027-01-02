"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  MapPin,
  Search,
  SlidersHorizontal,
  Ruler,
  Home,
  Tag,
} from "lucide-react";

type Purpose = "Buy" | "New Projects" | "Rent" | "Commercial" | "Agricultural";

const PURPOSE_OPTIONS: { label: string; value: Purpose }[] = [
  { label: "Buy Property", value: "Buy" },
  { label: "New Projects", value: "New Projects" },
  { label: "Rent", value: "Rent" },
  { label: "Commercial", value: "Commercial" },
  { label: "Agricultural", value: "Agricultural" },
];

const PROPERTY_TYPES_BY_PURPOSE: Record<Purpose, string[]> = {
  Buy: [
    "Flat / Apartment",
    "Independent House",
    "Singlex House",
    "Duplex",
    "Villa",
    "Residential Plot",
    "Land",
  ],
  "New Projects": [
    "Apartments",
    "Flats",
    "Duplex",
    "Villas",
    "Residential Projects",
    "Township Projects",
  ],
  Rent: [
    "Flat / Apartment",
    "Independent House",
    "Singlex House",
    "Duplex",
    "Villa",
    "Commercial Property",
  ],
  Commercial: [
    "Office Space",
    "Showroom",
    "Commercial Shop",
    "Commercial Building",
    "Commercial Land",
    "Warehouse",
    "Industrial Property",
  ],
  Agricultural: [
    "Agricultural Land",
    "Farmhouse",
    "Farm Land",
    "Agricultural Plot",
  ],
};

const POPULAR_BHOPAL_LOCATIONS = [
  "Ayodhya Bypass",
  "Kolar Road",
  "Bawadiya Kalan",
  "MP Nagar",
  "Awadhpuri",
  "Arera Colony",
  "Shahpura",
  "Hoshangabad Road",
  "Gulmohar Colony",
  "BHEL",
];

function getAreaUnits(purpose: Purpose, propertyType: string): string[] {
  if (propertyType === "Flat / Apartment" || propertyType === "Commercial Property") {
    return ["Sq. Ft.", "Sq. M."];
  }
  if (propertyType === "Land") {
    return ["Sq. Ft.", "Sq. Yd.", "Acre", "Hectare"];
  }
  if (
    propertyType === "Agricultural Land" ||
    propertyType === "Farm Land" ||
    propertyType === "Agricultural Plot" ||
    (purpose === "Agricultural" && propertyType !== "Farmhouse")
  ) {
    return ["Acre", "Hectare", "Sq. Ft."];
  }
  if (propertyType === "Farmhouse") {
    return ["Sq. Ft.", "Sq. Yd.", "Acre"];
  }
  if (purpose === "Commercial") {
    return ["Sq. Ft.", "Sq. M."];
  }
  return ["Sq. Ft.", "Sq. Yd.", "Sq. M."];
}

type OpenDropdown = "purpose" | "type" | "location" | "area" | null;

export function SmartSearchBar() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const [purpose, setPurpose] = useState<Purpose>("Buy");
  const [propertyType, setPropertyType] = useState<string>("");
  const [locationQuery, setLocationQuery] = useState<string>("");
  const [areaUnit, setAreaUnit] = useState<string>("Sq. Ft.");
  const [minArea, setMinArea] = useState<string>("");
  const [maxArea, setMaxArea] = useState<string>("");
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  // Dynamic More Filters state
  const [bhk, setBhk] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [facing, setFacing] = useState<string>("");
  const [postedBy, setPostedBy] = useState<string>("");
  const [furnishing, setFurnishing] = useState<string>("");
  const [constructionStatus, setConstructionStatus] = useState<string>("");
  const [projectStatus, setProjectStatus] = useState<string>("");
  const [verificationStatus, setVerificationStatus] = useState<string>("");

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const availableTypes = PROPERTY_TYPES_BY_PURPOSE[purpose];
  const areaUnits = getAreaUnits(purpose, propertyType);
  const filteredLocations = POPULAR_BHOPAL_LOCATIONS.filter((loc) =>
    loc.toLowerCase().includes(locationQuery.trim().toLowerCase())
  );

  const isPlotOrLand = [
    "Residential Plot",
    "Land",
    "Commercial Land",
    "Agricultural Land",
    "Farm Land",
    "Agricultural Plot",
  ].includes(propertyType);

  const showBhk =
    !isPlotOrLand &&
    purpose !== "Commercial" &&
    (purpose !== "Agricultural" || propertyType === "Farmhouse");

  const showFurnishing =
    !isPlotOrLand &&
    (purpose === "Rent" || purpose === "Buy" || propertyType === "Farmhouse");

  const showConstructionStatus =
    !isPlotOrLand && (purpose === "Buy" || purpose === "Commercial");

  const handlePurposeChange = (nextPurpose: Purpose) => {
    setPurpose(nextPurpose);
    setPropertyType("");
    setBhk("");
    setFurnishing("");
    setConstructionStatus("");
    setProjectStatus("");
    setAreaUnit(getAreaUnits(nextPurpose, "")[0]);
    setOpenDropdown(null);
  };

  const handleTypeChange = (nextType: string) => {
    setPropertyType(nextType);
    const nextUnits = getAreaUnits(purpose, nextType);
    if (!nextUnits.includes(areaUnit)) {
      setAreaUnit(nextUnits[0]);
    }
    if (
      [
        "Residential Plot",
        "Land",
        "Commercial Land",
        "Agricultural Land",
        "Farm Land",
        "Agricultural Plot",
      ].includes(nextType)
    ) {
      setBhk("");
      setFurnishing("");
      setConstructionStatus("");
    }
    setOpenDropdown(null);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("purpose", purpose.toLowerCase().replace(/\s+/g, "-"));
    if (propertyType) params.set("type", propertyType);
    if (locationQuery.trim()) params.set("q", locationQuery.trim());
    if (minArea) params.set("minArea", minArea);
    if (maxArea) params.set("maxArea", maxArea);
    if (bhk && showBhk) params.set("bhk", bhk);
    if (budget) params.set("budget", budget);
    if (facing) params.set("facing", facing);
    if (postedBy) params.set("postedBy", postedBy);
    if (furnishing && showFurnishing) params.set("furnishing", furnishing);
    if (constructionStatus && showConstructionStatus) {
      params.set("constructionStatus", constructionStatus);
    }
    if (projectStatus && purpose === "New Projects") {
      params.set("projectStatus", projectStatus);
    }
    if (verificationStatus) params.set("verification", verificationStatus);
    router.push(`/properties?${params.toString()}`);
  };

  const areaSummary =
    minArea || maxArea
      ? `${minArea || "0"}–${maxArea || "Any"} ${areaUnit}`
      : "Property Area";

  return (
    <div ref={containerRef} className="mx-auto w-full max-w-6xl">
      {/* Top Quick Purpose Tabs (Buy / Rent / Commercial) */}
      <div className="mx-auto mb-2 flex w-fit items-center rounded-t-xl border border-b-0 border-[#E5E7EB] bg-white/95 px-2 pt-1.5 backdrop-blur-md">
        {(["Buy", "Rent", "Commercial"] as Purpose[]).map((tab) => {
          const isActive = purpose === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handlePurposeChange(tab)}
              className={`border-b-2 px-5 py-2 text-sm font-semibold transition ${
                isActive
                  ? "border-[#FF2D2D] text-[#FF2D2D]"
                  : "border-transparent text-[#6B7280] hover:text-[#1E1E1E]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSearch}
        className="relative z-30 flex flex-col gap-2 rounded-2xl border border-[#E5E7EB] bg-white/95 p-2 shadow-2xl backdrop-blur-md lg:flex-row lg:items-center lg:gap-0 lg:p-2"
      >
        {/* 1. Purpose */}
        <div className="relative lg:w-44">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(openDropdown === "purpose" ? null : "purpose");
              setShowMoreFilters(false);
            }}
            className="flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-3 text-left text-sm font-semibold text-[#1E1E1E] transition hover:bg-[#FFF8F8]"
          >
            <span className="flex items-center gap-2 truncate">
              <Tag className="h-4 w-4 shrink-0 text-[#0F766E]" />
              <span className="truncate">{purpose}</span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-[#6B7280]" />
          </button>

          {openDropdown === "purpose" && (
            <div className="absolute left-0 top-full z-30 mt-2 w-56 rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl">
              {PURPOSE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handlePurposeChange(opt.value)}
                  className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                    purpose === opt.value
                      ? "bg-[#FF2D2D] text-white"
                      : "text-[#1E1E1E] hover:bg-[#FFF8F8]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden h-8 w-px bg-[#E5E7EB] lg:block" />

        {/* 2. Property Type */}
        <div className="relative lg:w-48">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(openDropdown === "type" ? null : "type");
              setShowMoreFilters(false);
            }}
            className="flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-3 text-left text-sm font-medium text-[#1E1E1E] transition hover:bg-[#FFF8F8]"
          >
            <span className="flex items-center gap-2 truncate">
              <Home className="h-4 w-4 shrink-0 text-[#0F766E]" />
              <span className="truncate">
                {propertyType || "Property Type"}
              </span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-[#6B7280]" />
          </button>

          {openDropdown === "type" && (
            <div className="absolute left-0 top-full z-30 mt-2 max-h-64 w-60 overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-1.5 shadow-xl">
              {availableTypes.map((typeOption) => (
                <button
                  key={typeOption}
                  type="button"
                  onClick={() => handleTypeChange(typeOption)}
                  className={`flex w-full items-center rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                    propertyType === typeOption
                      ? "bg-[#FF2D2D] text-white"
                      : "text-[#1E1E1E] hover:bg-[#FFF8F8]"
                  }`}
                >
                  {typeOption}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden h-8 w-px bg-[#E5E7EB] lg:block" />

        {/* 3. Location Search (Widest Central Field) */}
        <div className="relative flex-1">
          <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 transition focus-within:bg-[#FFF8F8]">
            <MapPin className="h-4 w-4 shrink-0 text-[#0F766E]" />
            <input
              type="text"
              value={locationQuery}
              onFocus={() => {
                setOpenDropdown("location");
                setShowMoreFilters(false);
              }}
              onChange={(e) => {
                setLocationQuery(e.target.value);
                setOpenDropdown("location");
                setShowMoreFilters(false);
              }}
              placeholder="Search locality or project in Bhopal..."
              className="w-full bg-transparent text-sm text-[#1E1E1E] outline-none placeholder:text-[#6B7280]"
            />
          </div>

          {openDropdown === "location" && (
            <div className="absolute left-0 top-full z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-xl">
              <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
                Popular Bhopal Locations
              </p>
              {filteredLocations.length > 0 ? (
                filteredLocations.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => {
                      setLocationQuery(loc);
                      setOpenDropdown(null);
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-sm text-[#1E1E1E] transition hover:bg-[#FFF8F8]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#0F766E]" />
                    {loc}
                  </button>
                ))
              ) : (
                <p className="px-2.5 py-2 text-xs text-[#6B7280]">
                  Press Search to find &ldquo;{locationQuery}&rdquo; in Bhopal
                </p>
              )}
            </div>
          )}
        </div>

        <div className="hidden h-8 w-px bg-[#E5E7EB] lg:block" />

        {/* 4. Property Area */}
        <div className="relative lg:w-48">
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(openDropdown === "area" ? null : "area");
              setShowMoreFilters(false);
            }}
            className="flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-3 text-left text-sm font-medium text-[#1E1E1E] transition hover:bg-[#FFF8F8]"
          >
            <span className="flex items-center gap-2 truncate">
              <Ruler className="h-4 w-4 shrink-0 text-[#0F766E]" />
              <span className="truncate">{areaSummary}</span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-[#6B7280]" />
          </button>

          {openDropdown === "area" && (
            <div className="absolute right-0 top-full z-30 mt-2 w-72 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                Select Area Unit
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {areaUnits.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setAreaUnit(unit)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      areaUnit === unit
                        ? "bg-[#FF2D2D] text-white"
                        : "bg-[#FFF8F8] text-[#1E1E1E] hover:bg-[#FFEFF0]"
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  value={minArea}
                  onChange={(e) => setMinArea(e.target.value)}
                  placeholder="Min"
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 text-xs text-[#1E1E1E] outline-none focus:border-[#0F766E]"
                />
                <input
                  type="number"
                  min={0}
                  value={maxArea}
                  onChange={(e) => setMaxArea(e.target.value)}
                  placeholder="Max"
                  className="w-full rounded-xl border border-[#E5E7EB] px-3 py-2 text-xs text-[#1E1E1E] outline-none focus:border-[#0F766E]"
                />
              </div>
            </div>
          )}
        </div>

        {/* 5. Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#FF2D2D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E02424] lg:ml-1"
        >
          <Search className="h-4 w-4 text-[#FFE5E5]" />
          <span>Search</span>
        </button>
      </form>

      {/* Collapsible More Filters Bar */}
      <div className="relative z-10 mt-3 flex flex-col items-center">
        <button
          type="button"
          onClick={() => {
            setShowMoreFilters((prev) => !prev);
            setOpenDropdown(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE5E5]/40 bg-[#FF2D2D]/75 px-4 py-1.5 text-xs font-semibold text-[#FFF8F8] backdrop-blur-sm transition hover:bg-[#FF2D2D]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#FFE5E5]" />
          More Filters
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              showMoreFilters ? "rotate-180" : ""
            }`}
          />
        </button>

        {showMoreFilters && (
          <div className="mt-3 grid w-full gap-3 rounded-2xl border border-[#E5E7EB] bg-white/95 p-4 text-left shadow-xl backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                {purpose === "Rent" ? "Monthly Rent Budget" : "Budget Range"}
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
              >
                <option value="">Any Budget</option>
                <option value="0-50L">Up to ₹50 L</option>
                <option value="50L-1Cr">₹50 L – ₹1 Cr</option>
                <option value="1Cr+">₹1 Cr+</option>
              </select>
            </div>

            {showBhk && (
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  BHK
                </label>
                <select
                  value={bhk}
                  onChange={(e) => setBhk(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
                >
                  <option value="">Any BHK</option>
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4 BHK</option>
                  <option value="4+">4+ BHK</option>
                </select>
              </div>
            )}

            {showFurnishing && (
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Furnishing
                </label>
                <select
                  value={furnishing}
                  onChange={(e) => setFurnishing(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
                >
                  <option value="">Any Furnishing</option>
                  <option value="Furnished">Furnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              </div>
            )}

            {showConstructionStatus && (
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Construction Status
                </label>
                <select
                  value={constructionStatus}
                  onChange={(e) => setConstructionStatus(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
                >
                  <option value="">Any Status</option>
                  <option value="Ready to Move">Ready to Move</option>
                  <option value="Under Construction">Under Construction</option>
                </select>
              </div>
            )}

            {purpose === "New Projects" && (
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Project Status
                </label>
                <select
                  value={projectStatus}
                  onChange={(e) => setProjectStatus(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
                >
                  <option value="">Any Project Status</option>
                  <option value="New Launch">New Launch</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="Ready to Move">Ready to Move</option>
                </select>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Posted By
              </label>
              <select
                value={postedBy}
                onChange={(e) => setPostedBy(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
              >
                <option value="">Anyone</option>
                <option value="Owner">Owner</option>
                <option value="Agent">Agent / Broker</option>
                <option value="Builder">Builder / Developer</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Verification Status
              </label>
              <select
                value={verificationStatus}
                onChange={(e) => setVerificationStatus(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
              >
                <option value="">All</option>
                <option value="Verified">Verified</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Facing
              </label>
              <select
                value={facing}
                onChange={(e) => setFacing(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2 text-sm text-[#1E1E1E] outline-none"
              >
                <option value="">Any Facing</option>
                <option value="East">East</option>
                <option value="West">West</option>
                <option value="North">North</option>
                <option value="South">South</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Quick Sub-Filters Bar (Full House / Land-Plot / BHK / Status / New Builder Projects) */}
      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#E5E7EB]/80 bg-white/95 px-4 py-2.5 text-xs shadow-sm backdrop-blur-md sm:justify-between">
        <div className="flex items-center gap-4">
          <label className="flex cursor-pointer items-center gap-1.5 font-medium text-[#1E1E1E]">
            <input
              type="radio"
              name="quick-category"
              checked={propertyType !== "Residential Plot" && propertyType !== "Land"}
              onChange={() => setPropertyType("")}
              className="h-3.5 w-3.5 accent-[#0F766E]"
            />
            Full House
          </label>
          <label className="flex cursor-pointer items-center gap-1.5 font-medium text-[#1E1E1E]">
            <input
              type="radio"
              name="quick-category"
              checked={propertyType === "Residential Plot" || propertyType === "Land"}
              onChange={() => setPropertyType("Residential Plot")}
              className="h-3.5 w-3.5 accent-[#0F766E]"
            />
            Land/Plot
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
            aria-label="BHK Type"
            className="rounded-lg border border-[#E5E7EB] bg-[#FFF8F8] px-2.5 py-1.5 text-xs font-medium text-[#1E1E1E] outline-none"
          >
            <option value="">BHK Type</option>
            <option value="1 BHK">1 BHK</option>
            <option value="2 BHK">2 BHK</option>
            <option value="3 BHK">3 BHK</option>
            <option value="4+ BHK">4+ BHK</option>
          </select>

          <select
            value={constructionStatus}
            onChange={(e) => setConstructionStatus(e.target.value)}
            aria-label="Property Status"
            className="rounded-lg border border-[#E5E7EB] bg-[#FFF8F8] px-2.5 py-1.5 text-xs font-medium text-[#1E1E1E] outline-none"
          >
            <option value="">Property Status</option>
            <option value="Ready to Move">Ready to Move</option>
            <option value="Under Construction">Under Construction</option>
          </select>

          <label className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#FFF8F8] px-2.5 py-1.5 font-medium text-[#1E1E1E]">
            <input
              type="checkbox"
              checked={purpose === "New Projects"}
              onChange={(e) =>
                handlePurposeChange(e.target.checked ? "New Projects" : "Buy")
              }
              className="h-3.5 w-3.5 accent-[#FF2D2D]"
            />
            New Builder Projects
          </label>
        </div>
      </div>
    </div>
  );
}
