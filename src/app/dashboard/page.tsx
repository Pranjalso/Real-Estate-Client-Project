"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "motion/react";
import {
  Bell,
  Bookmark,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  Home,
  LayoutDashboard,
  MessageSquare,
  TrendingUp,
  User,
} from "lucide-react";
import { PROPERTIES, formatPrice } from "@/data/properties";

type TabId =
  | "overview"
  | "profile"
  | "saved"
  | "enquiries"
  | "visits"
  | "tracker"
  | "documents"
  | "payments"
  | "valuation"
  | "notifications";

const NAV_ITEMS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { id: "profile", label: "My Profile", icon: User },
  { id: "saved", label: "Saved Properties", icon: Bookmark },
  { id: "enquiries", label: "My Enquiries", icon: MessageSquare },
  { id: "visits", label: "Site Visits", icon: Calendar },
  { id: "tracker", label: "Purchase Tracker", icon: CheckCircle2 },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "valuation", label: "Property Valuation", icon: TrendingUp },
  { id: "notifications", label: "Notifications", icon: Bell },
];

const PURCHASE_STAGES = [
  {
    stage: "Stage 1: Property Site Visit",
    timeline: "1–2 Days",
    status: "Completed",
    action: "Visited property and confirmed interest.",
  },
  {
    stage: "Stage 2: Legal Document Verification",
    timeline: "3–5 Days",
    status: "Verified",
    action: "Ownership and registry records verified.",
  },
  {
    stage: "Stage 3: Property Booking",
    timeline: "1 Day",
    status: "Booked",
    action: "Booking amount paid and receipt issued.",
  },
  {
    stage: "Stage 4: Agreement Process",
    timeline: "Within 15 Days",
    status: "Under Review",
    action: "Review and sign the Sale Agreement.",
  },
  {
    stage: "Stage 5: Loan Process / Cash Payment",
    timeline: "10–15 Days",
    status: "Pending",
    action: "Complete bank formalities or payment schedule.",
  },
  {
    stage: "Stage 6: Property Registry",
    timeline: "Within 30–31 Days",
    status: "Pending",
    action: "Complete registration formalities.",
  },
  {
    stage: "Stage 7: Property Possession",
    timeline: "On Registry",
    status: "Pending",
    action: "Inspect property and receive keys.",
  },
];

const profileSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
});

export default function BuyerDashboardPage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [savedIds, setSavedIds] = useState<string[]>(["prop-1", "prop-2"]);

  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "Aarav Sharma",
      email: "aarav.sharma@example.com",
    },
  });

  const savedProperties = PROPERTIES.filter((p) => savedIds.includes(p.id));

  const onSaveProfile = (data: z.infer<typeof profileSchema>) => {
    toast.success(`Profile updated for ${data.fullName}.`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar Navigation */}
        <aside className="lg:w-64 lg:shrink-0">
          <div className="rounded-2xl border border-[#EBDDD1] bg-white p-3 shadow-sm">
            <div className="mb-3 border-b border-[#EBDDD1] px-3 pb-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5D]">
                Buyer Dashboard
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#1E1B18]">
                Aarav Sharma
              </p>
            </div>
            <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "bg-[#4A3020] text-white"
                        : "text-[#7A6A5D] hover:bg-[#FFF8F1] hover:text-[#1E1B18]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#FFC978]" : "text-[#F2994A]"
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <motion.div
          key={activeTab}
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="flex-1 rounded-2xl border border-[#EBDDD1] bg-white p-6 shadow-sm"
        >
          {activeTab === "overview" && (
            <div>
              <h1 className="text-2xl font-bold text-[#1E1B18]">
                Dashboard Overview
              </h1>
              <p className="mt-1 text-sm text-[#7A6A5D]">
                Track your saved properties, enquiries, site visits, and
                purchase progress.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "Total Saved Properties", value: savedProperties.length },
                  { label: "Total Enquiries", value: 3 },
                  { label: "Upcoming Site Visits", value: 1 },
                  { label: "Active Transactions", value: 1 },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl border border-[#EBDDD1] bg-[#FFF8F1] p-5"
                  >
                    <p className="text-xs font-semibold text-[#7A6A5D]">
                      {card.label}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-[#4A3020]">
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "profile" && (
            <form
              onSubmit={profileForm.handleSubmit(onSaveProfile)}
              className="max-w-lg space-y-4"
            >
              <h2 className="text-xl font-bold text-[#1E1B18]">My Profile</h2>
              <div>
                <label className="text-xs font-semibold text-[#7A6A5D]">
                  Full Name
                </label>
                <input
                  {...profileForm.register("fullName")}
                  className="mt-1 w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6A5D]">
                  Registered Mobile Number
                </label>
                <input
                  value="+91 9876543210"
                  disabled
                  className="mt-1 w-full rounded-xl border border-[#EBDDD1] bg-slate-100 px-3 py-2.5 text-sm text-[#7A6A5D]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#7A6A5D]">
                  Email Address
                </label>
                <input
                  {...profileForm.register("email")}
                  className="mt-1 w-full rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#4A3020] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#633F28]"
              >
                Save Changes
              </button>
            </form>
          )}

          {activeTab === "saved" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">
                Saved Properties ({savedProperties.length})
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {savedProperties.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-[#EBDDD1] bg-[#FFF8F1] p-4"
                  >
                    <p className="font-bold text-[#1E1B18]">{p.title}</p>
                    <p className="text-xs text-[#7A6A5D]">
                      {p.location}, {p.city} • {p.areaSqFt} sq.ft
                    </p>
                    <p className="mt-2 text-lg font-bold text-[#4A3020]">
                      {formatPrice(p.price, p.listingType)}
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Link
                        href={`/properties/${p.id}`}
                        className="rounded-lg bg-[#4A3020] px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setSavedIds((prev) => prev.filter((id) => id !== p.id));
                          toast.info("Removed from saved properties.");
                        }}
                        className="rounded-lg border border-[#EBDDD1] bg-white px-3 py-1.5 text-xs font-semibold text-[#E06B5D]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "enquiries" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">My Enquiries</h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#4A3020]">
                      ENQ-PROP-1-4821
                    </span>
                    <span className="rounded-full bg-[#6F8F72]/15 px-2.5 py-0.5 text-xs font-semibold text-[#6F8F72]">
                      Admin Follow-up: Contacted
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-[#1E1B18]">
                    Skyline Crest Luxury Apartment
                  </p>
                  <p className="text-xs text-[#7A6A5D]">Submitted: 30 Dec 2026</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "visits" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">Site Visits</h2>
              <div className="mt-4 rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#1E1B18]">
                    Skyline Crest Luxury Apartment
                  </span>
                  <span className="rounded-full bg-[#F2994A]/20 px-2.5 py-0.5 text-xs font-semibold text-[#4A3020]">
                    Confirmed
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#7A6A5D]">
                  Scheduled: 02 Jan 2027 • 11:00 AM
                </p>
              </div>
            </div>
          )}

          {activeTab === "tracker" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">
                7-Stage Property Purchase Progress Tracker
              </h2>
              <div className="mt-5 space-y-3">
                {PURCHASE_STAGES.map((item) => (
                  <div
                    key={item.stage}
                    className="rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold text-[#1E1B18]">{item.stage}</p>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#4A3020] ring-1 ring-[#EBDDD1]">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#7A6A5D]">
                      Timeline: {item.timeline} • {item.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "documents" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">Documents</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  "Property Documents",
                  "Legal Verification Documents",
                  "Booking Receipt",
                  "Agreement Documents",
                ].map((doc) => (
                  <div
                    key={doc}
                    className="flex items-center justify-between rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-4"
                  >
                    <span className="text-sm font-semibold text-[#1E1B18]">
                      {doc}
                    </span>
                    <span className="text-xs font-semibold text-[#6F8F72]">
                      Available
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "payments" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">Payments</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-4">
                  <p className="text-xs text-[#7A6A5D]">Agreed Price</p>
                  <p className="mt-1 text-xl font-bold text-[#4A3020]">
                    ₹85,00,000
                  </p>
                </div>
                <div className="rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-4">
                  <p className="text-xs text-[#7A6A5D]">Amount Paid</p>
                  <p className="mt-1 text-xl font-bold text-[#6F8F72]">
                    ₹5,00,000
                  </p>
                </div>
                <div className="rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-4">
                  <p className="text-xs text-[#7A6A5D]">Pending Amount</p>
                  <p className="mt-1 text-xl font-bold text-[#E06B5D]">
                    ₹80,00,000
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "valuation" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">
                Property Valuation
              </h2>
              <div className="mt-4 rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-5">
                <p className="text-sm font-semibold text-[#1E1B18]">
                  Estimated Market Value: ₹82,50,000 – ₹88,00,000
                </p>
                <p className="mt-1 text-xs text-[#7A6A5D]">
                  Indicative estimate based on comparable Bhopal listings.
                </p>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div>
              <h2 className="text-xl font-bold text-[#1E1B18]">
                Notifications
              </h2>
              <div className="mt-4 space-y-2.5">
                {[
                  "Site visit confirmed for Skyline Crest Luxury Apartment.",
                  "Legal document verification completed.",
                  "Booking receipt uploaded to your Documents section.",
                ].map((note) => (
                  <div
                    key={note}
                    className="flex items-center gap-2.5 rounded-xl border border-[#EBDDD1] bg-[#FFF8F1] p-3.5 text-sm text-[#1E1B18]"
                  >
                    <Home className="h-4 w-4 shrink-0 text-[#F2994A]" />
                    {note}
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
