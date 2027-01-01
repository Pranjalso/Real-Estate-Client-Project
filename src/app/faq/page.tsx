"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

const FAQ_CATEGORIES = [
  {
    category: "Buyer FAQs",
    items: [
      {
        q: "How can I search for properties in Bhopal?",
        a: "Use the Smart Search Bar on the homepage to select Purpose, Property Type, Location (e.g. Kolar Road, MP Nagar), and Property Area, then click Search.",
      },
      {
        q: "How can I request a site visit?",
        a: "Open any property details page and click 'Schedule a Site Visit' to pick your preferred date and time.",
      },
      {
        q: "How can I track my property purchase process?",
        a: "Log in to your Buyer Dashboard (/dashboard) and open the 7-Stage Purchase Progress Tracker.",
      },
    ],
  },
  {
    category: "Seller FAQs",
    items: [
      {
        q: "How can I list my property?",
        a: "Click 'Post Property' in the header and complete the 4-step listing wizard with basic details, technical specs, photos, and review.",
      },
      {
        q: "How can I track my listing approval status?",
        a: "After submission, your listing status (Submitted, Under Review, Published, or Changes Required) is visible in your Dashboard.",
      },
    ],
  },
  {
    category: "Payments & Documentation FAQs",
    items: [
      {
        q: "How does document verification work?",
        a: "Our verification team reviews ownership documents, registry records, and RERA details before marking a listing as Verified.",
      },
      {
        q: "How can I check my payment status?",
        a: "All booking amounts, installments, and receipts are tracked inside the Payments section of your Dashboard.",
      },
    ],
  },
];

export default function FaqPage() {
  const [openKey, setOpenKey] = useState<string | null>("Buyer FAQs-0");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-[#1E1E1E] sm:text-4xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-[#6B7280]">
          Find answers to common questions about buying, selling, and using
          2XPROPERTIES.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {FAQ_CATEGORIES.map((group) => (
          <div key={group.category}>
            <h2 className="text-lg font-bold text-[#FF2D2D]">
              {group.category}
            </h2>
            <div className="mt-3 space-y-2.5">
              {group.items.map((item, idx) => {
                const key = `${group.category}-${idx}`;
                const isOpen = openKey === key;
                return (
                  <div
                    key={key}
                    className="rounded-2xl border border-[#E5E7EB] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#1E1E1E]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0F766E] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E5E7EB] px-5 py-3.5 text-sm text-[#6B7280]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-[#E5E7EB] bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-[#1E1E1E]">
          Can&apos;t find the answer you&apos;re looking for? Our support team
          is here to help.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <Link
            href="/contact"
            className="rounded-xl bg-[#FF2D2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E02424]"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
