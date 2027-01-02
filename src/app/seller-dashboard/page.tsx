"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  LayoutDashboard,
  MessageSquare,
  PlusCircle,
} from "lucide-react";

type SellerTab = "overview" | "properties" | "tracker" | "installments" | "documents";

const SELLING_STAGES = [
  { stage: 1, name: "Property Listing", status: "Done" },
  { stage: 2, name: "Buyer Enquiry & Site Visit", status: "Done" },
  { stage: 3, name: "Document Verification", status: "In Progress" },
  { stage: 4, name: "Booking Amount", status: "Upcoming" },
  { stage: 5, name: "Sale Agreement", status: "Upcoming" },
  { stage: 6, name: "Loan / Remaining Payment", status: "Upcoming" },
  { stage: 7, name: "Property Registry", status: "Upcoming" },
  { stage: 8, name: "Property Handover", status: "Upcoming" },
];

const INSTALLMENTS = [
  { part: "Part 1 (Booking)", amount: "₹7,50,000", status: "Received", date: "15 Apr 2026" },
  { part: "Part 2", amount: "₹7,50,000", status: "Received", date: "25 Apr 2026" },
  { part: "Part 3", amount: "₹15,00,000", status: "Pending", date: "—" },
  { part: "Final Payment", amount: "₹45,00,000", status: "Pending", date: "—" },
];

export default function SellerDashboardPage() {
  const [activeTab, setActiveTab] = useState<SellerTab>("overview");

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 pb-16 text-[#1E1E1E]">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Sidebar */}
          <aside className="lg:w-64 lg:shrink-0">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
              <div className="mb-4 border-b border-[#F3F4F6] pb-3">
                <p className="text-sm font-bold text-[#1E1E1E]">Seller Dashboard</p>
                <p className="text-[11px] text-[#6B7280]">Manage listings &amp; sales</p>
              </div>

              <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {(
                  [
                    { id: "overview", label: "Overview", icon: LayoutDashboard },
                    { id: "properties", label: "My Listed Properties", icon: Building2 },
                    { id: "tracker", label: "Selling Tracker", icon: CheckCircle2 },
                    { id: "installments", label: "Payment Installments", icon: CreditCard },
                    { id: "documents", label: "Documents", icon: FileText },
                  ] as { id: SellerTab; label: string; icon: typeof LayoutDashboard }[]
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                        activeTab === item.id
                          ? "bg-[#0F766E] text-white"
                          : "text-[#6B7280] hover:bg-[#FFF8F8] hover:text-[#1E1E1E]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-4 space-y-2 border-t border-[#F3F4F6] pt-3">
                <Link
                  href="/post-property"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FF2D2D] px-3 py-2 text-xs font-bold text-white"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  Post New Property
                </Link>
                <Link
                  href="/dashboard"
                  className="block rounded-xl bg-[#FFF8F8] px-3 py-2 text-center text-xs font-bold text-[#1E1E1E]"
                >
                  Switch to Buyer Dashboard →
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Listed Properties", value: "1", icon: Building2 },
                { label: "Buyer Enquiries", value: "5", icon: MessageSquare },
                { label: "Site Visits", value: "2", icon: Calendar },
                { label: "Total Received", value: "₹15,00,000", icon: CreditCard },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm"
                  >
                    <Icon className="h-4 w-4 text-[#0F766E]" />
                    <p className="mt-2 text-xl font-extrabold text-[#1E1E1E] sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#6B7280]">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            {(activeTab === "overview" || activeTab === "tracker") && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#1E1E1E]">
                  8-Stage Selling Progress Tracker
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {SELLING_STAGES.map((s) => (
                    <div
                      key={s.stage}
                      className="flex items-center justify-between rounded-xl border border-[#E5E7EB] p-3.5 text-xs"
                    >
                      <span className="font-semibold">
                        {s.stage}. {s.name}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-bold ${
                          s.status === "Done"
                            ? "bg-[#ECFDF5] text-[#0F766E]"
                            : s.status === "In Progress"
                              ? "bg-[#FFE5E5] text-[#FF2D2D]"
                              : "bg-[#F3F4F6] text-[#6B7280]"
                        }`}
                      >
                        {s.status}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(activeTab === "overview" || activeTab === "installments") && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#1E1E1E]">
                  Payment Installment Tracking
                </h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E5E7EB] text-[#6B7280]">
                        <th className="py-2 pr-4">Installment</th>
                        <th className="py-2 pr-4">Amount</th>
                        <th className="py-2 pr-4">Status</th>
                        <th className="py-2">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {INSTALLMENTS.map((row) => (
                        <tr key={row.part} className="border-b border-[#F3F4F6]">
                          <td className="py-3 pr-4 font-semibold">{row.part}</td>
                          <td className="py-3 pr-4 font-bold">{row.amount}</td>
                          <td className="py-3 pr-4">
                            <span
                              className={`rounded-full px-2 py-0.5 font-semibold ${
                                row.status === "Received"
                                  ? "bg-[#ECFDF5] text-[#0F766E]"
                                  : "bg-[#FEF3C7] text-[#B45309]"
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3 text-[#6B7280]">{row.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {activeTab === "properties" && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">My Listed Properties</h2>
                <p className="mt-2 text-xs text-[#6B7280]">
                  3 BHK Duplex Villa • Ayodhya Bypass, Bhopal • ₹75,00,000 • Status: Published
                </p>
              </section>
            )}

            {activeTab === "documents" && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">Property Documents &amp; Verification</h2>
                <ul className="mt-3 space-y-2 text-xs">
                  <li>• Ownership Document — Verified</li>
                  <li>• Approved Building Plan — Verified</li>
                  <li>• Registry Documents — Pending</li>
                </ul>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
