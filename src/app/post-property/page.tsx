"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Home, Building2, LandPlot } from "lucide-react";

type Category = "Residential" | "Commercial" | "Land/Plot";

const SUBTYPES: Record<Category, string[]> = {
  Residential: ["Rent", "Resale", "PG/Hostel", "Flatmates"],
  Commercial: ["Rent", "Sale"],
  "Land/Plot": ["Resale"],
};

export default function PostPropertyPage() {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<Category>("Residential");
  const [adType, setAdType] = useState("Rent");
  const [city, setCity] = useState("Bhopal");
  const [locality, setLocality] = useState("");
  const [price, setPrice] = useState("");
  const [bhk, setBhk] = useState("2 BHK");
  const [area, setArea] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCategoryChange = (cat: Category) => {
    setCategory(cat);
    setAdType(SUBTYPES[cat][0]);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#FFF8F8]/60 py-14 text-[#1E1E1E]">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#0F766E]/30 bg-white p-8 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#0F766E]" />
          <h1 className="mt-4 text-2xl font-extrabold">
            Property Listing Submitted!
          </h1>
          <p className="mt-2 text-xs text-[#6B7280]">
            Your {category} ({adType}) listing in {locality || city} is now Under Review.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/listing-status"
              className="rounded-xl bg-[#FF2D2D] px-5 py-2.5 text-xs font-bold text-white"
            >
              View Listing Status
            </Link>
            <Link
              href="/seller-dashboard"
              className="rounded-xl border border-[#E5E7EB] px-5 py-2.5 text-xs font-bold"
            >
              Go to Seller Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#1E1E1E] sm:text-3xl">
              Sell or Rent Your Property{" "}
              <span className="font-bold text-[#FF2D2D]">For Free</span>
            </h1>
            <p className="text-xs text-[#6B7280]">
              Step {step} of 4 • Conditional {category} ({adType}) Form
            </p>
          </div>
          <span className="rounded-full bg-[#FFE5E5] px-3 py-1 text-xs font-bold text-[#FF2D2D]">
            {step * 25}% Done
          </span>
        </div>

        {/* Step Progress Bar */}
        <div className="mt-4 grid grid-cols-4 gap-2">
          {["Basic Details", "Technical Specs", "Photos & Desc", "Review"].map(
            (label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(idx + 1)}
                className={`rounded-xl py-2 text-center text-[11px] font-bold transition sm:text-xs ${
                  step === idx + 1
                    ? "bg-[#FF2D2D] text-white"
                    : step > idx + 1
                      ? "bg-[#0F766E] text-white"
                      : "border border-[#E5E7EB] bg-white text-[#6B7280]"
                }`}
              >
                {idx + 1}. {label}
              </button>
            )
          )}
        </div>

        <div className="mt-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <div className="space-y-5 text-sm">
              <div>
                <label className="text-xs font-bold uppercase text-[#6B7280]">
                  Property Category
                </label>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {(
                    [
                      { id: "Residential", icon: Home },
                      { id: "Commercial", icon: Building2 },
                      { id: "Land/Plot", icon: LandPlot },
                    ] as { id: Category; icon: typeof Home }[]
                  ).map((c) => {
                    const Icon = c.icon;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleCategoryChange(c.id)}
                        className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 text-xs font-bold transition ${
                          category === c.id
                            ? "border-[#FF2D2D] bg-[#FFF8F8] text-[#FF2D2D]"
                            : "border-[#E5E7EB] text-[#6B7280]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {c.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[#6B7280]">
                  Select Property Ad Type
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SUBTYPES[category].map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setAdType(sub)}
                      className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                        adType === sub
                          ? "bg-[#0F766E] text-white"
                          : "border border-[#E5E7EB] bg-white text-[#1E1E1E]"
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">City</label>
                  <input
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Locality / Area
                  </label>
                  <input
                    value={locality}
                    onChange={(e) => setLocality(e.target.value)}
                    placeholder="e.g. Arera Colony, Kolar Road"
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Expected Price / Rent (₹)
                </label>
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 7500000 or 25000"
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 text-sm">
              <h2 className="text-base font-bold">
                Technical Details — {category} ({adType})
              </h2>

              {category === "Residential" && adType === "PG/Hostel" && (
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Room Types Available
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {["Single", "Double", "Three", "Four"].map((r) => (
                      <label
                        key={r}
                        className="flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] px-3 py-2 text-xs font-semibold"
                      >
                        <input type="checkbox" className="accent-[#0F766E]" />
                        {r}
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {category === "Residential" && adType !== "PG/Hostel" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      BHK Type
                    </label>
                    <select
                      value={bhk}
                      onChange={(e) => setBhk(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                    >
                      <option>1 BHK</option>
                      <option>2 BHK</option>
                      <option>3 BHK</option>
                      <option>4+ BHK</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      Built-up Area (Sq. Ft.)
                    </label>
                    <input
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. 1450"
                      className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                    />
                  </div>
                </div>
              )}

              {category === "Commercial" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      Furnishing
                    </label>
                    <select className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none">
                      <option>Bare Shell</option>
                      <option>Semi-Furnished</option>
                      <option>Fully Furnished</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      Super Built-up Area (Sq. Ft.)
                    </label>
                    <input
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. 2200"
                      className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                    />
                  </div>
                </div>
              )}

              {category === "Land/Plot" && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      Plot Area (Sq. Ft.)
                    </label>
                    <input
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. 3000"
                      className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      Boundary Wall / Corner Plot
                    </label>
                    <select className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none">
                      <option>Boundary Wall: Yes</option>
                      <option>Boundary Wall: No</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-sm">
              <h2 className="text-base font-bold">Photos &amp; Description</h2>
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Upload Property Photos
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="mt-1.5 block w-full rounded-xl border border-dashed border-[#E5E7EB] bg-[#FFF8F8] p-4 text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Property Description
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe layout, nearby landmarks, and key highlights..."
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3 text-xs">
              <h2 className="text-base font-bold">Review &amp; Submit Listing</h2>
              <p><strong>Category:</strong> {category} ({adType})</p>
              <p><strong>Location:</strong> {locality || "Bhopal"}, {city}</p>
              <p><strong>Price:</strong> ₹{price || "On Request"}</p>
              <p><strong>Area:</strong> {area || "—"} sq.ft.</p>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[#E5E7EB] pt-5">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="rounded-xl border border-[#E5E7EB] px-5 py-2.5 text-xs font-bold disabled:opacity-40"
            >
              Back
            </button>
            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1))}
                className="rounded-xl bg-[#FF2D2D] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#E02424]"
              >
                Save &amp; Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="rounded-xl bg-[#0F766E] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0D655E]"
              >
                Submit Listing
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
