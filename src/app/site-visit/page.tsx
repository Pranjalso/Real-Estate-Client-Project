"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Clock } from "lucide-react";
import { PROPERTIES, formatPrice } from "@/data/properties";

export default function SiteVisitPage() {
  const property = PROPERTIES[0];
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("10:00 AM - 12:00 PM");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          Site Visit Request &amp; Confirmation
        </h1>
        <p className="mt-1 text-xs text-[#6B7280]">
          Select your preferred date and time to inspect the property.
        </p>

        {property && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={property.imageUrl}
              alt={property.title}
              className="h-24 w-full rounded-xl object-cover sm:w-32"
            />
            <div>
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
              Your site visit request has been submitted successfully!
            </h2>
            <div className="mt-4 inline-block rounded-xl bg-[#FFF8F8] px-4 py-3 text-left text-xs">
              <p><strong>Request ID:</strong> VISIT-2027-312</p>
              <p><strong>Requested Date:</strong> {visitDate || "Tomorrow"}</p>
              <p><strong>Preferred Time:</strong> {visitTime}</p>
              <p><strong>Status:</strong> Pending Confirmation</p>
            </div>
            <div className="mt-5">
              <Link
                href="/dashboard"
                className="rounded-xl bg-[#0F766E] px-5 py-2.5 text-xs font-bold text-white"
              >
                Track in Buyer Dashboard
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
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280]">
                  <Calendar className="h-3.5 w-3.5 text-[#FF2D2D]" />
                  Preferred Visit Date *
                </label>
                <input
                  required
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                />
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6B7280]">
                  <Clock className="h-3.5 w-3.5 text-[#0F766E]" />
                  Preferred Time Slot
                </label>
                <select
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
                >
                  <option>10:00 AM - 12:00 PM</option>
                  <option>12:00 PM - 02:00 PM</option>
                  <option>03:00 PM - 05:00 PM</option>
                  <option>05:00 PM - 07:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#6B7280]">
                Additional Message (Optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any pickup or landmark instructions..."
                className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#FF2D2D] py-3 text-xs font-bold text-white transition hover:bg-[#E02424]"
            >
              Submit Site Visit Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
