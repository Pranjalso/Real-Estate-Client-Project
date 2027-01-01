import Link from "next/link";
import { Building2, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F8] px-3.5 py-1 text-xs font-semibold text-[#FF2D2D] ring-1 ring-[#E5E7EB]">
          <Building2 className="h-3.5 w-3.5 text-[#0F766E]" />
          About 2XPROPERTIES
        </span>
        <h1 className="mt-4 text-3xl font-bold text-[#1E1E1E] sm:text-4xl">
          Simplifying Real Estate in Bhopal
        </h1>
        <p className="mt-3 leading-relaxed text-[#6B7280]">
          2XPROPERTIES is a technology-enabled real estate platform that
          supports buyers and sellers throughout the complete property journey—from
          property discovery and valuation to legal verification, booking,
          registry, and possession.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8] p-6">
            <h2 className="text-lg font-bold text-[#FF2D2D]">Our Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
              To make property buying and selling more organized, transparent,
              and convenient through technology and human support.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8] p-6">
            <h2 className="text-lg font-bold text-[#FF2D2D]">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
              To simplify the real estate journey by connecting property buyers
              and sellers and supporting them through every important stage.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold text-[#1E1E1E]">For Buyers</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#6B7280]">
              {[
                "Property Search & Discovery",
                "Direct Enquiries & Site Visit Coordination",
                "Property Document Verification Support",
                "7-Stage Purchase Progress Tracking",
                "Payment & Registry Coordination",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1E1E1E]">For Sellers</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#6B7280]">
              {[
                "Easy 4-Step Property Listing",
                "Property Valuation Tool",
                "Buyer Enquiry & Site Visit Management",
                "Document Verification Support",
                "Selling Progress & Installment Tracking",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#FF2D2D] p-6 text-white sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#FFE5E5]" />
              MP Nagar Zone II, Bhopal, Madhya Pradesh
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#FFE5E5]" />
              +91 98765 43210 •{" "}
              <Mail className="h-4 w-4 text-[#FFE5E5]" />
              support@2xproperty.com
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-xl bg-[#FFE5E5] px-5 py-2.5 text-sm font-bold text-[#FF2D2D] hover:bg-[#0F766E] hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
