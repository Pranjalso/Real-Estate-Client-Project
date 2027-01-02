import Link from "next/link";
import { TrendingUp } from "lucide-react";

const LOCALITY_INSIGHTS = [
  { name: "Arera Colony", avgRate: "₹7,500 / sq.ft.", growth: "+8.4%", demand: "Very High" },
  { name: "Bawadiya Kalan", avgRate: "₹5,800 / sq.ft.", growth: "+11.2%", demand: "High" },
  { name: "Kolar Road", avgRate: "₹4,500 / sq.ft.", growth: "+9.8%", demand: "High" },
  { name: "Ayodhya Bypass", avgRate: "₹4,200 / sq.ft.", growth: "+10.5%", demand: "Very High" },
  { name: "MP Nagar", avgRate: "₹9,200 / sq.ft.", growth: "+6.7%", demand: "Commercial Hub" },
  { name: "Hoshangabad Road", avgRate: "₹4,800 / sq.ft.", growth: "+12.1%", demand: "Fast Growing" },
];

export default function MarketInsightsPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE5E5] px-3 py-1 text-xs font-bold uppercase text-[#FF2D2D]">
              <TrendingUp className="h-3.5 w-3.5" />
              Property Market Intelligence
            </span>
            <h1 className="mt-3 text-2xl font-extrabold sm:text-4xl">
              Bhopal Real Estate Market Insights
            </h1>
          </div>
          <Link
            href="/valuation"
            className="rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white"
          >
            Check Property Valuation
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LOCALITY_INSIGHTS.map((loc) => (
            <div
              key={loc.name}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold">{loc.name}</h2>
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-bold text-[#0F766E]">
                  {loc.growth} YoY
                </span>
              </div>
              <p className="mt-3 text-2xl font-extrabold text-[#FF2D2D]">
                {loc.avgRate}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">Demand: {loc.demand}</p>
              <Link
                href={`/properties?q=${encodeURIComponent(loc.name)}`}
                className="mt-4 inline-block text-xs font-bold text-[#0F766E] hover:underline"
              >
                Explore Properties →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
