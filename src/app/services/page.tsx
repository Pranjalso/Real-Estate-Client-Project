"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  FileText,
  Globe,
  Home,
  Paintbrush,
  Scale,
  ShieldCheck,
  Truck,
} from "lucide-react";

const SERVICES = [
  {
    id: "home-loan",
    title: "Home Loan",
    badge: "Lowest Interest",
    icon: Calculator,
    desc: "Compare multiple banking partners, check instant eligibility, and get doorstep loan assistance.",
    highlights: ["Rates starting 8.35% p.a.", "Zero hidden charges", "7-day fast disbursal"],
  },
  {
    id: "legal-services",
    title: "Property Legal Services",
    badge: "Verified Partners",
    icon: Scale,
    desc: "Complete title verification, RERA checks, sale deed drafting, and legal consultation.",
    highlights: ["Title & Encumbrance Check", "Sale Agreement Drafting", "Registry Assistance"],
  },
  {
    id: "rent-agreement",
    title: "Online Rent Agreement",
    badge: "Same Day Delivery",
    icon: FileText,
    desc: "Hassle-free biometric & e-stamped rental agreements delivered to your doorstep.",
    highlights: ["Govt. Approved e-Stamp", "Biometric at Doorstep", "150+ Cities Covered"],
  },
  {
    id: "home-interiors",
    title: "Home Interior Design",
    badge: "45-Day Guarantee",
    icon: Home,
    desc: "End-to-end modular kitchens, wardrobes, false ceilings, and full home interiors.",
    highlights: ["Free 3D Design", "10-Year Warranty", "Transparent Pricing"],
  },
  {
    id: "painting-cleaning",
    title: "Painting & Deep Cleaning",
    badge: "Up to 60% Off",
    icon: Paintbrush,
    desc: "Professional home painting, bathroom & kitchen deep cleaning, and pest control.",
    highlights: ["Trained Professionals", "Eco-Friendly Products", "On-Time Completion"],
  },
  {
    id: "packers-movers",
    title: "Packers & Movers",
    badge: "100% Damage Protection",
    icon: Truck,
    desc: "Safe within-city and inter-city house shifting with multi-layer packaging.",
    highlights: ["Instant Price Quote", "Live Tracking", "Zero Hidden Costs"],
  },
  {
    id: "nri-property",
    title: "NRI Property Management",
    badge: "Dedicated RM",
    icon: Globe,
    desc: "Buy, sell, rent, or manage your Bhopal property from anywhere in the world.",
    highlights: ["Tenant Management", "Periodic Inspections", "Tax & Legal Support"],
  },
];

export default function ServicesPage() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  const emi =
    monthlyRate > 0
      ? Math.round(
          (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1)
        )
      : Math.round(loanAmount / totalMonths);

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 pb-16 text-[#1E1E1E]">
      {/* Hero */}
      <section className="border-b border-[#E5E7EB] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE5E5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF2D2D]">
            <ShieldCheck className="h-3.5 w-3.5" />
            End-to-End Property Services
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
            Everything You Need Beyond Buying &amp; Renting
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#6B7280]">
            Home loans, legal verification, rent agreements, interiors, painting,
            packers &amp; movers, and NRI management — all in one place.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm transition hover:border-[#FF2D2D] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF8F8] text-[#FF2D2D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#FFE5E5] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#FF2D2D]">
                      {service.badge}
                    </span>
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#1E1E1E]">
                    {service.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                    {service.desc}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#1E1E1E]">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="mt-6 block w-full rounded-xl bg-[#1E1E1E] py-2.5 text-center text-xs font-bold text-white transition hover:bg-[#FF2D2D]"
                >
                  Book / Enquire Now
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Home Loan EMI Calculator */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-[#1E1E1E] sm:text-2xl">
            Home Loan EMI Calculator
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Plan your loan smartly with instant monthly EMI estimates.
          </p>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>Loan Amount</span>
                  <span className="text-[#FF2D2D]">
                    ₹{(loanAmount / 100000).toFixed(1)} Lakhs
                  </span>
                </div>
                <input
                  type="range"
                  min={500000}
                  max={50000000}
                  step={500000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="mt-2 w-full accent-[#FF2D2D]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>Interest Rate (% p.a.)</span>
                  <span className="text-[#0F766E]">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min={6.5}
                  max={14}
                  step={0.1}
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="mt-2 w-full accent-[#0F766E]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>Tenure (Years)</span>
                  <span className="text-[#1E1E1E]">{tenureYears} Years</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="mt-2 w-full accent-[#1E1E1E]"
                />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FFF8F8] p-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                Estimated Monthly EMI
              </p>
              <p className="mt-2 text-3xl font-extrabold text-[#FF2D2D] sm:text-4xl">
                ₹{emi.toLocaleString("en-IN")}
              </p>
              <Link
                href="/contact"
                className="mt-5 rounded-xl bg-[#0F766E] px-6 py-2.5 text-xs font-bold text-white transition hover:bg-[#0D655E]"
              >
                Check Loan Eligibility
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
