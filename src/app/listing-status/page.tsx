import Link from "next/link";
import { CheckCircle2, Clock, FileCheck2 } from "lucide-react";

export default function ListingStatusPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              Listing Status &amp; Admin Review
            </h1>
            <p className="mt-1 text-xs text-[#6B7280]">
              Track verification remarks and approval status for your submitted property.
            </p>
          </div>
          <Link
            href="/seller-dashboard"
            className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold"
          >
            Back to Seller Dashboard
          </Link>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase text-[#6B7280]">
                Property ID: PROP-2027-901
              </span>
              <h2 className="text-lg font-bold">
                3 BHK Duplex Villa • Ayodhya Bypass, Bhopal
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#B45309]">
              <Clock className="h-3.5 w-3.5" />
              Under Review
            </span>
          </div>

          <div className="mt-5 grid gap-4 text-xs sm:grid-cols-2">
            <div className="rounded-xl bg-[#FFF8F8] p-4">
              <p className="font-bold text-[#1E1E1E]">Admin Verification Remarks</p>
              <p className="mt-1 text-[#6B7280]">
                Property details &amp; photos verified. Awaiting final ownership document check.
              </p>
            </div>
            <div className="rounded-xl bg-[#FFF8F8] p-4">
              <p className="font-bold text-[#1E1E1E]">Status History</p>
              <ul className="mt-1.5 space-y-1 text-[#6B7280]">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
                  Submitted — 10 Apr 2026
                </li>
                <li className="flex items-center gap-1.5">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#FF2D2D]" />
                  Under Review — 12 Apr 2026
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/post-property"
              className="rounded-xl bg-[#FF2D2D] px-5 py-2.5 text-xs font-bold text-white"
            >
              Edit Property Details
            </Link>
            <Link
              href="/seller-dashboard"
              className="rounded-xl border border-[#E5E7EB] px-5 py-2.5 text-xs font-bold"
            >
              Upload Documents
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
