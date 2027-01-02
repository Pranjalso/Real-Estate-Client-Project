"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Phone, ShieldCheck, Sparkles, X } from "lucide-react";

type PlanCategory = "tenant" | "owner" | "buyer" | "seller" | "commercial";

interface PlanItem {
  name: string;
  originalPrice: string;
  price: string;
  badge?: string;
  highlight?: boolean;
  subtitle: string;
  features: { label: string; included: boolean; value?: string }[];
}

const PLANS_DATA: Record<PlanCategory, PlanItem[]> = {
  tenant: [
    {
      name: "Freedom Plan",
      originalPrice: "₹2,149",
      price: "₹1,649",
      subtitle: "Get genuine house owner contacts matching your requirements.",
      features: [
        { label: "Premium Filters", included: true },
        { label: "Number of Contacts", included: true, value: "upto 25" },
        { label: "Instant Property Alerts", included: true },
        { label: "Locality Experts", included: false },
        { label: "Rent Negotiation", included: false },
      ],
    },
    {
      name: "Relax Plan",
      originalPrice: "₹4,999",
      price: "₹3,999",
      badge: "MOST POPULAR",
      highlight: true,
      subtitle: "Get a Relationship Manager to help you save time and money.",
      features: [
        { label: "Premium Filters", included: true },
        { label: "Number of Contacts", included: true, value: "upto 50" },
        { label: "Instant Property Alerts", included: true },
        { label: "Locality Experts", included: true },
        { label: "Rent Negotiation", included: true },
      ],
    },
    {
      name: "MoneyBack Plan",
      originalPrice: "₹7,499",
      price: "₹5,999",
      badge: "100% GUARANTEE",
      subtitle: "Get guaranteed home or 100% refund.",
      features: [
        { label: "Premium Filters", included: true },
        { label: "Number of Contacts", included: true, value: "upto 50" },
        { label: "Instant Property Alerts", included: true },
        { label: "Locality Experts", included: true },
        { label: "Rent Negotiation", included: true },
      ],
    },
  ],
  owner: [
    {
      name: "Relax",
      originalPrice: "₹3,899",
      price: "₹3,399",
      badge: "ON CALL ASSISTANCE",
      subtitle: "Dedicated RM support to find verified tenants quickly.",
      features: [
        { label: "45 Days Plan Validity", included: true },
        { label: "Relationship Manager (RM)", included: true },
        { label: "Top Slot Listing (5x Visibility)", included: false },
        { label: "Photoshoot of Property", included: false },
      ],
    },
    {
      name: "Super Relax",
      originalPrice: "₹6,399",
      price: "₹5,899",
      badge: "HOUSE VISIT ASSISTANCE",
      highlight: true,
      subtitle: "Personal field assistant + property promotion & photoshoot.",
      features: [
        { label: "45 Days Plan Validity", included: true },
        { label: "Relationship Manager (RM)", included: true },
        { label: "Top Slot Listing (5x Visibility)", included: true },
        { label: "Photoshoot of Property", included: true },
      ],
    },
    {
      name: "MoneyBack",
      originalPrice: "₹7,499",
      price: "₹6,999",
      badge: "100% GUARANTEE",
      subtitle: "Guaranteed tenants or 100% moneyback.",
      features: [
        { label: "45 Days Plan Validity", included: true },
        { label: "Relationship Manager (RM)", included: true },
        { label: "Rental Agreement Home Delivered", included: true },
        { label: "Privacy of Phone Number", included: true },
      ],
    },
  ],
  buyer: [
    {
      name: "Power Plan",
      originalPrice: "₹2,499",
      price: "₹1,899",
      subtitle: "Direct owner contacts + instant property alerts.",
      features: [
        { label: "Number of Contacts", included: true, value: "upto 25" },
        { label: "Consultations with Experts", included: true },
        { label: "Loan Assistance", included: true },
        { label: "Free Legal Verification", included: false },
      ],
    },
    {
      name: "Property Expert Plan",
      originalPrice: "₹4,999",
      price: "₹3,499",
      badge: "RECOMMENDED",
      highlight: true,
      subtitle: "Dedicated Property Expert + Negotiation + Free Legal Consultation.",
      features: [
        { label: "Number of Contacts", included: true, value: "upto 50" },
        { label: "Consultations with Experts", included: true },
        { label: "Loan Assistance", included: true },
        { label: "Free Legal Verification", included: true },
      ],
    },
    {
      name: "Property Expert MoneyBack",
      originalPrice: "₹6,999",
      price: "₹4,999",
      badge: "100% REFUND",
      subtitle: "Guaranteed property or 100% refund.",
      features: [
        { label: "Number of Contacts", included: true, value: "upto 50" },
        { label: "Dedicated Property Expert", included: true },
        { label: "Free Interior Design Consultation", included: true },
        { label: "Free Legal Verification", included: true },
      ],
    },
  ],
  seller: [
    {
      name: "Relax",
      originalPrice: "₹9,999",
      price: "₹7,499",
      subtitle: "Get buyers quickly & save lakhs on brokerage.",
      features: [
        { label: "3 Months Validity", included: true },
        { label: "Relationship Manager (RM)", included: true },
        { label: "Property Promotion on Site", included: true },
        { label: "Personal Field Assistant", included: false },
      ],
    },
    {
      name: "Super Relax",
      originalPrice: "₹16,499",
      price: "₹13,499",
      badge: "POPULAR",
      highlight: true,
      subtitle: "Leave your house keys & worries to us.",
      features: [
        { label: "3 Months Validity", included: true },
        { label: "Relationship Manager (RM)", included: true },
        { label: "Property Promotion on Site", included: true },
        { label: "Personal Field Assistant", included: true },
      ],
    },
    {
      name: "MoneyBack",
      originalPrice: "₹19,999",
      price: "₹16,499",
      badge: "GUARANTEED BUYER",
      subtitle: "Guaranteed buyers or 100% moneyback.",
      features: [
        { label: "3 Months Validity", included: true },
        { label: "Relationship Manager (RM)", included: true },
        { label: "Facebook Marketing", included: true },
        { label: "Photoshoot of Property", included: true },
      ],
    },
  ],
  commercial: [
    {
      name: "Commercial Freedom",
      originalPrice: "₹2,499",
      price: "₹1,499",
      subtitle: "Office, shop, or warehouse — found faster.",
      features: [
        { label: "45 Days Plan Validity", included: true },
        { label: "Get 50 Contacts", included: true },
        { label: "Unlock Premium Filters", included: true },
        { label: "Relationship Manager", included: false },
      ],
    },
    {
      name: "Commercial Relax",
      originalPrice: "₹4,499",
      price: "₹2,999",
      badge: "MOST POPULAR",
      highlight: true,
      subtitle: "RM + Schedule meetings on your behalf + Rent negotiation.",
      features: [
        { label: "45 Days Plan Validity", included: true },
        { label: "Get 50 Contacts", included: true },
        { label: "Relationship Manager (RM)", included: true },
        { label: "Rental Agreement Service", included: true },
      ],
    },
    {
      name: "Commercial Super Relax",
      originalPrice: "₹9,999",
      price: "₹7,499",
      subtitle: "Complete commercial advisory + field visits.",
      features: [
        { label: "3 Months Plan Validity", included: true },
        { label: "Dedicated Property Expert", included: true },
        { label: "Legal Assistance", included: true },
        { label: "On Demand Support", included: true },
      ],
    },
  ],
};

const ASSISTED_STEPS = [
  {
    step: "01",
    title: "Looking for a Property?",
    desc: "Choose one of our Assisted Plans and make your property journey simpler.",
  },
  {
    step: "02",
    title: "Meet Your House-Hunt Assistant",
    desc: "A dedicated Relationship Manager is assigned to understand your exact needs.",
  },
  {
    step: "03",
    title: "City-Level Expertise",
    desc: "We shortlist verified properties across Bhopal's top localities matching your budget.",
  },
  {
    step: "04",
    title: "Visits & Negotiation",
    desc: "We contact owners, schedule site visits, and negotiate the best deal on your behalf.",
  },
  {
    step: "05",
    title: "Move In / Close Deal",
    desc: "Complete legal verification, agreements, and registry smoothly.",
  },
];

export default function PlansPage() {
  const [activeTab, setActiveTab] = useState<PlanCategory>("tenant");
  const plans = PLANS_DATA[activeTab];

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 pb-16 text-[#1E1E1E]">
      {/* Header */}
      <section className="border-b border-[#E5E7EB] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE5E5] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FF2D2D]">
            <Sparkles className="h-3.5 w-3.5" />
            Zero Brokerage Assisted Plans
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1E1E1E] sm:text-4xl">
            Choose a Plan &amp; Save Lakhs on Brokerage
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#6B7280]">
            Trusted by lakhs of buyers, tenants, owners, and commercial clients.
          </p>

          {/* Responsive Category Tabs */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {(
              [
                { id: "tenant", label: "Tenant Plans" },
                { id: "owner", label: "Owner Plans" },
                { id: "buyer", label: "Buyer Plans" },
                { id: "seller", label: "Seller Plans" },
                { id: "commercial", label: "Commercial Plans" },
              ] as { id: PlanCategory; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  activeTab === tab.id
                    ? "bg-[#FF2D2D] text-white shadow-sm"
                    : "border border-[#E5E7EB] bg-white text-[#1E1E1E] hover:bg-[#FFF8F8]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md ${
                plan.highlight
                  ? "border-[#0F766E] ring-2 ring-[#0F766E]/20"
                  : "border-[#E5E7EB]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-[#1E1E1E]">
                    {plan.name}
                  </h2>
                  {plan.badge && (
                    <span className="rounded-full bg-[#FFE5E5] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#FF2D2D]">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-[#1E1E1E]">
                    {plan.price}
                  </span>
                  <span className="text-sm text-[#6B7280] line-through">
                    {plan.originalPrice}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">+18% GST</span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                  {plan.subtitle}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#F3F4F6] pt-5 text-xs">
                  {plan.features.map((feat) => (
                    <li
                      key={feat.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <span
                        className={
                          feat.included
                            ? "font-medium text-[#1E1E1E]"
                            : "text-[#9CA3AF]"
                        }
                      >
                        {feat.label}
                      </span>
                      {feat.value ? (
                        <span className="font-bold text-[#0F766E]">
                          {feat.value}
                        </span>
                      ) : feat.included ? (
                        <Check className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      ) : (
                        <X className="h-4 w-4 shrink-0 text-[#D1D5DB]" />
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className={`mt-6 block w-full rounded-xl py-3 text-center text-xs font-bold text-white transition ${
                  plan.highlight
                    ? "bg-[#0F766E] hover:bg-[#0D655E]"
                    : "bg-[#FF2D2D] hover:bg-[#E02424]"
                }`}
              >
                Subscribe Now
              </Link>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#6B7280]">
          For assistance call us at{" "}
          <span className="font-bold text-[#FF2D2D]">+91-89-055-522-22</span>
        </p>
      </section>

      {/* How Assisted Plans Work */}
      <section className="border-t border-[#E5E7EB] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-[#1E1E1E]">
            How Assisted Plans Work
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {ASSISTED_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8]/60 p-5 text-center"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#FF2D2D] text-xs font-extrabold text-white">
                  {item.step}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#1E1E1E]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#1E1E1E] p-6 text-white sm:flex-row">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 shrink-0 text-[#0F766E]" />
              <div>
                <p className="text-sm font-bold">Need help choosing a plan?</p>
                <p className="text-xs text-white/75">
                  Talk to our Bhopal property advisors for a free consultation.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF2D2D] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#E02424]"
            >
              <Phone className="h-3.5 w-3.5" />
              Request Callback
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
