"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, CheckCheck } from "lucide-react";

const INITIAL_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Site Visit Confirmed",
    message: "Your visit for 3 BHK Duplex in Ayodhya Bypass is confirmed for Saturday 11:00 AM.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "n2",
    title: "Document Verification Update",
    message: "Ownership documents have been verified by our legal team.",
    time: "1 day ago",
    read: false,
  },
  {
    id: "n3",
    title: "New Enquiry Response",
    message: "Seller has responded to your enquiry ENQ-2027-409.",
    time: "2 days ago",
    read: true,
  },
];

export default function NotificationsPage() {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 py-10 text-[#1E1E1E]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#FF2D2D]" />
            <h1 className="text-2xl font-extrabold">Notifications</h1>
          </div>
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-bold text-[#0F766E] hover:bg-[#FFF8F8]"
          >
            <CheckCheck className="h-4 w-4" />
            Mark All as Read
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {items.map((n) => (
            <div
              key={n.id}
              className={`rounded-2xl border p-4 shadow-sm transition ${
                n.read
                  ? "border-[#E5E7EB] bg-white"
                  : "border-[#FF2D2D]/40 bg-[#FFF8F8]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold">{n.title}</h2>
                <span className="text-[11px] text-[#6B7280]">{n.time}</span>
              </div>
              <p className="mt-1 text-xs text-[#4B5563]">{n.message}</p>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Link
            href="/dashboard"
            className="text-xs font-bold text-[#FF2D2D] hover:underline"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
