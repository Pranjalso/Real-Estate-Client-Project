import Link from "next/link";
import { Building2, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#EBDDD1] bg-white p-6 shadow-sm sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF8F1] px-3.5 py-1 text-xs font-semibold text-[#4A3020] ring-1 ring-[#EBDDD1]">
          <Building2 className="h-3.5 w-3.5 text-[#F2994A]" />
          About 2x property
        </span>
        <h1 className="mt-4 text-3xl font-bold text-[#1E1B18] sm:text-4xl">
          Simplifying Real Estate in Bhopal
        </h1>
        <p className="mt-3 leading-relaxed text-[#7A6A5D]">
          2x property is a technology-enabled real estate platform that
          supports buyers and sellers throughout the complete property journey—from
          property discovery and valuation to legal verification, booking,
          registry, and possession.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#EBDDD1] bg-[#FFF8F1] p-6">
            <h2 className="text-lg font-bold text-[#4A3020]">Our Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#7A6A5D]">
              To make property buying and selling more organized, transparent,
              and convenient through technology and human support.
            </p>
          </div>
          <div className="rounded-2xl border border-[#EBDDD1] bg-[#FFF8F1] p-6">
            <h2 className="text-lg font-bold text-[#4A3020]">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#7A6A5D]">
              To simplify the real estate journey by connecting property buyers
              and sellers and supporting them through every important stage.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold text-[#1E1B18]">For Buyers</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#7A6A5D]">
              {[
                "Property Search & Discovery",
                "Direct Enquiries & Site Visit Coordination",
                "Property Document Verification Support",
                "7-Stage Purchase Progress Tracking",
                "Payment & Registry Coordination",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#6F8F72]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1E1B18]">For Sellers</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#7A6A5D]">
              {[
                "Easy 4-Step Property Listing",
                "Property Valuation Tool",
                "Buyer Enquiry & Site Visit Management",
                "Document Verification Support",
                "Selling Progress & Installment Tracking",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#F2994A]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#4A3020] p-6 text-white sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#FFC978]" />
              MP Nagar Zone II, Bhopal, Madhya Pradesh
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#FFC978]" />
              +91 98765 43210 •{" "}
              <Mail className="h-4 w-4 text-[#FFC978]" />
              support@2xproperty.com
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-xl bg-[#FFC978] px-5 py-2.5 text-sm font-bold text-[#4A3020] hover:bg-[#F2994A] hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
