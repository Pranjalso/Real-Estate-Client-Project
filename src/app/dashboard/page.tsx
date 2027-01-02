"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  Heart,
  Home,
  LayoutDashboard,
  MessageSquare,
  User,
} from "lucide-react";
import { PROPERTIES, formatPrice } from "@/data/properties";

type BuyerTab =
  | "overview"
  | "tracker"
  | "saved"
  | "enquiries"
  | "visits"
  | "documents"
  | "payments";

const PURCHASE_STAGES = [
  {
    stage: 1,
    name: "Property Site Visit",
    timeline: "1–2 Days",
    status: "Completed",
    action: "Visited & confirmed interest",
  },
  {
    stage: 2,
    name: "Legal Document Verification",
    timeline: "3–5 Days",
    status: "In Progress",
    action: "Ownership & registry records under review",
  },
  {
    stage: 3,
    name: "Property Booking",
    timeline: "1 Day",
    status: "Upcoming",
    action: "Confirm booking terms & token amount",
  },
  {
    stage: 4,
    name: "Agreement Process",
    timeline: "Within 15 Days",
    status: "Upcoming",
    action: "Review & sign Sale Agreement",
  },
  {
    stage: 5,
    name: "Loan Process / Cash Payment",
    timeline: "7–15 Days",
    status: "Upcoming",
    action: "Complete bank formalities or payment schedule",
  },
  {
    stage: 6,
    name: "Property Registry",
    timeline: "Within 30–31 Days",
    status: "Upcoming",
    action: "Sub-registrar appointment & registration",
  },
  {
    stage: 7,
    name: "Property Possession",
    timeline: "Final Step",
    status: "Upcoming",
    action: "Inspect property & receive keys",
  },
];

export default function BuyerDashboardPage() {
  const [activeTab, setActiveTab] = useState<BuyerTab>("overview");
  const savedProperties = PROPERTIES.slice(0, 3);

  const navItems: { id: BuyerTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "tracker", label: "Purchase Tracker", icon: CheckCircle2 },
    { id: "saved", label: "Saved Properties", icon: Heart },
    { id: "enquiries", label: "My Enquiries", icon: MessageSquare },
    { id: "visits", label: "Site Visits", icon: Calendar },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "payments", label: "Payments", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 pb-16 text-[#1E1E1E]">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Sidebar (Desktop) + Horizontal Scroll Tabs (Mobile) */}
          <aside className="lg:w-64 lg:shrink-0">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center gap-3 border-b border-[#F3F4F6] pb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE5E5] text-[#FF2D2D]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1E1E1E]">Buyer Account</p>
                  <p className="text-[11px] text-[#6B7280]">ID: BUY-2027-01</p>
                </div>
              </div>

              <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#FF2D2D] text-white"
                          : "text-[#6B7280] hover:bg-[#FFF8F8] hover:text-[#1E1E1E]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-4 border-t border-[#F3F4F6] pt-3">
                <Link
                  href="/seller-dashboard"
                  className="block rounded-xl bg-[#FFF8F8] px-3 py-2 text-center text-xs font-bold text-[#0F766E] transition hover:bg-[#0F766E] hover:text-white"
                >
                  Switch to Seller Dashboard →
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-6">
            {/* Overview Cards */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Saved Properties", value: "3", icon: Heart },
                { label: "Total Enquiries", value: "4", icon: MessageSquare },
                { label: "Upcoming Visits", value: "1", icon: Calendar },
                { label: "Active Transactions", value: "1", icon: Home },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm"
                  >
                    <Icon className="h-4 w-4 text-[#FF2D2D]" />
                    <p className="mt-2 text-2xl font-extrabold text-[#1E1E1E]">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#6B7280]">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            {(activeTab === "overview" || activeTab === "tracker") && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#1E1E1E]">
                      Property Purchase Progress Tracker
                    </h2>
                    <p className="text-xs text-[#6B7280]">
                      7-stage guided journey from Site Visit to Possession
                    </p>
                  </div>
                  <Link
                    href="/transaction-room"
                    className="rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0D655E]"
                  >
                    Open Transaction Room
                  </Link>
                </div>

                <div className="mt-5 space-y-3">
                  {PURCHASE_STAGES.map((s) => (
                    <div
                      key={s.stage}
                      className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5E7EB] p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            s.status === "Completed"
                              ? "bg-[#0F766E] text-white"
                              : s.status === "In Progress"
                                ? "bg-[#FF2D2D] text-white"
                                : "bg-[#F3F4F6] text-[#6B7280]"
                          }`}
                        >
                          {s.stage}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#1E1E1E]">
                            {s.name}
                          </p>
                          <p className="text-xs text-[#6B7280]">{s.action}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-[#6B7280]">{s.timeline}</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-semibold ${
                            s.status === "Completed"
                              ? "bg-[#ECFDF5] text-[#0F766E]"
                              : s.status === "In Progress"
                                ? "bg-[#FFE5E5] text-[#FF2D2D]"
                                : "bg-[#F3F4F6] text-[#6B7280]"
                          }`}
                        >
                          {s.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(activeTab === "overview" || activeTab === "saved") && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#1E1E1E]">
                  Saved Properties
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {savedProperties.map((p) => (
                    <Link
                      key={p.id}
                      href={`/properties/${p.id}`}
                      className="overflow-hidden rounded-xl border border-[#E5E7EB] transition hover:border-[#FF2D2D]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.imageUrl}
                        alt={p.title}
                        className="h-32 w-full object-cover"
                      />
                      <div className="p-3">
                        <p className="line-clamp-1 text-sm font-bold">
                          {p.title}
                        </p>
                        <p className="text-xs text-[#6B7280]">{p.location}</p>
                        <p className="mt-1 text-sm font-extrabold text-[#FF2D2D]">
                          {formatPrice(p.price, p.listingType)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "enquiries" && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">My Enquiries</h2>
                <p className="mt-2 text-xs text-[#6B7280]">
                  ENQ-1042 • 3 BHK Duplex in Ayodhya Bypass • Status: Admin Following Up
                </p>
              </section>
            )}

            {activeTab === "visits" && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">Scheduled Site Visits</h2>
                <p className="mt-2 text-xs text-[#6B7280]">
                  VISIT-208 • Kolar Road Villa • Confirmed for Saturday, 11:00 AM
                </p>
              </section>
            )}

            {activeTab === "documents" && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">Purchase Documents</h2>
                <ul className="mt-3 space-y-2 text-xs text-[#1E1E1E]">
                  <li>• Legal Verification Report — Under Review</li>
                  <li>• Booking Receipt — Pending</li>
                  <li>• Sale Agreement Draft — Upcoming</li>
                </ul>
              </section>
            )}

            {activeTab === "payments" && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">Payment Summary</h2>
                <div className="mt-3 grid gap-3 text-xs sm:grid-cols-3">
                  <div className="rounded-xl bg-[#FFF8F8] p-3">
                    <p className="text-[#6B7280]">Agreed Price</p>
                    <p className="mt-1 text-base font-bold">₹75,00,000</p>
                  </div>
                  <div className="rounded-xl bg-[#FFF8F8] p-3">
                    <p className="text-[#6B7280]">Amount Paid</p>
                    <p className="mt-1 text-base font-bold text-[#0F766E]">₹5,00,000</p>
                  </div>
                  <div className="rounded-xl bg-[#FFF8F8] p-3">
                    <p className="text-[#6B7280]">Pending Amount</p>
                    <p className="mt-1 text-base font-bold text-[#FF2D2D]">₹70,00,000</p>
                  </div>
                </div>
              </section>
            )}

            {/* Notifications strip */}
            <div className="flex items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 text-xs shadow-sm">
              <Bell className="h-4 w-4 shrink-0 text-[#FF2D2D]" />
              <span>
                <strong>Latest Update:</strong> Legal document verification is in progress for your shortlisted property.
              </span>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
