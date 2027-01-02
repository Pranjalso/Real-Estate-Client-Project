"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageSquare } from "lucide-react";
import { PROPERTIES, formatPrice } from "@/data/properties";

export default function EnquiryPage() {
  const property = PROPERTIES[0];
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState("Interested in Buying");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          Buyer Enquiry Form
        </h1>
        <p className="mt-1 text-xs text-[#6B7280]">
          Submit your enquiry and our team will connect you with the property owner.
        </p>

        {/* Selected Property Summary */}
        {property && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={property.imageUrl}
              alt={property.title}
              className="h-24 w-full rounded-xl object-cover sm:w-32"
            />
            <div className="flex-1">
              <span className="text-[11px] font-bold uppercase text-[#0F766E]">
                ID: {property.id}
              </span>
              <h2 className="text-base font-bold">{property.title}</h2>
              <p className="text-xs text-[#6B7280]">
                {property.location}, {property.city}
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#FF2D2D]">
                {formatPrice(property.price, property.listingType)}
              </p>
            </div>
          </div>
        )}

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-[#0F766E]/30 bg-white p-6 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#0F766E]" />
            <h2 className="mt-3 text-lg font-bold">
              Your enquiry has been submitted successfully!
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Our team will contact you shortly.
            </p>
            <div className="mt-4 inline-block rounded-xl bg-[#FFF8F8] px-4 py-3 text-left text-xs">
              <p><strong>Enquiry ID:</strong> ENQ-2027-409</p>
              <p><strong>Status:</strong> Submitted</p>
            </div>
            <div className="mt-5 flex justify-center gap-3">
              <Link
                href="/site-visit"
                className="rounded-xl bg-[#FF2D2D] px-5 py-2.5 text-xs font-bold text-white"
              >
                Schedule Site Visit
              </Link>
              <Link
                href="/dashboard"
                className="rounded-xl border border-[#E5E7EB] px-5 py-2.5 text-xs font-bold"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm text-sm"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Full Name *
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none focus:border-[#FF2D2D]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none focus:border-[#FF2D2D]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none focus:border-[#FF2D2D]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Enquiry Type
                </label>
                <select
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                >
                  <option>Interested in Buying</option>
                  <option>Need More Information</option>
                  <option>Request a Callback</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Message / Additional Requirements
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Any specific questions about the property..."
                className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none focus:border-[#FF2D2D]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF2D2D] py-3 text-xs font-bold text-white transition hover:bg-[#E02424]"
            >
              <MessageSquare className="h-4 w-4" />
              Submit Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
