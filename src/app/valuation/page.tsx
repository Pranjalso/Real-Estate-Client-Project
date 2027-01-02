"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator } from "lucide-react";

const LOCALITY_RATES: Record<string, number> = {
  "Arera Colony": 7500,
  "Kolar Road": 4500,
  "Ayodhya Bypass": 4200,
  "Bawadiya Kalan": 5800,
  "MP Nagar": 9200,
  "Hoshangabad Road": 4800,
};

export default function ValuationPage() {
  const [locality, setLocality] = useState("Arera Colony");
  const [area, setArea] = useState(1500);
  const [propertyType, setPropertyType] = useState("Flat / Apartment");

  const rate = LOCALITY_RATES[locality] ?? 5000;
  const estimated = area * rate;
  const minVal = Math.round(estimated * 0.92);
  const maxVal = Math.round(estimated * 1.08);

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE5E5] px-3 py-1 text-xs font-bold uppercase text-[#FF2D2D]">
            <Calculator className="h-3.5 w-3.5" />
            AI Property Valuation
          </span>
          <h1 className="mt-3 text-2xl font-extrabold sm:text-4xl">
            Know Your Property Value
          </h1>
          <p className="mt-2 text-sm text-[#6B7280]">
            Estimate market value across Bhopal localities before buying or selling.
          </p>
        </div>

        <div className="mt-8 grid gap-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
          <div className="space-y-4 text-sm">
            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Locality in Bhopal
              </label>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
              >
                {Object.keys(LOCALITY_RATES).map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Property Type
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
              >
                <option>Flat / Apartment</option>
                <option>Duplex / Villa</option>
                <option>Residential Plot</option>
                <option>Commercial</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Area (Sq. Ft.)
              </label>
              <input
                type="number"
                min={200}
                max={50000}
                value={area}
                onChange={(e) => setArea(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-[#FFF8F8] p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
              Estimated Market Value
            </p>
            <p className="mt-2 text-3xl font-extrabold text-[#FF2D2D]">
              ₹{(estimated / 100000).toFixed(2)} Lakhs
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              Range: ₹{(minVal / 100000).toFixed(2)}L – ₹{(maxVal / 100000).toFixed(2)}L (₹{rate}/sq.ft.)
            </p>
            <Link
              href="/post-property"
              className="mt-6 rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0D655E]"
            >
              List Your Property
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
