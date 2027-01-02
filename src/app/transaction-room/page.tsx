import Link from "next/link";
import { CheckCircle2, FileText, Lock, MessageSquare } from "lucide-react";

export default function TransactionRoomPage() {
  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#0F766E]">
              <Lock className="h-3.5 w-3.5" />
              TXN-2027-089
            </span>
            <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              My Property Transaction Room
            </h1>
            <p className="text-xs text-[#6B7280]">
              3 BHK Duplex Villa • Ayodhya Bypass, Bhopal • Agreed Price: ₹75,00,000
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold"
          >
            Back to Dashboard
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <FileText className="h-4 w-4 text-[#FF2D2D]" />
              Document Management
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li className="flex justify-between border-b border-[#F3F4F6] pb-2">
                <span>Ownership Documents</span>
                <span className="font-bold text-[#0F766E]">Verified</span>
              </li>
              <li className="flex justify-between border-b border-[#F3F4F6] pb-2">
                <span>Legal Verification Report</span>
                <span className="font-bold text-[#FF2D2D]">Under Review</span>
              </li>
              <li className="flex justify-between">
                <span>Sale Agreement Draft</span>
                <span className="text-[#6B7280]">Pending</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <CheckCircle2 className="h-4 w-4 text-[#0F766E]" />
              Agreement &amp; Registry Status
            </h2>
            <p className="mt-3 text-xs text-[#6B7280]">
              Relationship Manager: <strong>Rahul Verma</strong>
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              Next Step: Complete legal verification &amp; schedule booking payment.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FF2D2D] px-4 py-2.5 text-xs font-bold text-white"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Contact Relationship Manager
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
