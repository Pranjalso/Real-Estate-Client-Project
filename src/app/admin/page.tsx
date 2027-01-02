"use client";

import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";

type AdminTab = "dashboard" | "properties" | "leads" | "users";

export default function AdminPanelPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");

  return (
    <div className="min-h-screen bg-[#FFF8F8]/60 pb-16 text-[#1E1E1E]">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Sidebar */}
          <aside className="lg:w-64 lg:shrink-0">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center gap-2 border-b border-[#F3F4F6] pb-3">
                <ShieldCheck className="h-5 w-5 text-[#FF2D2D]" />
                <p className="text-sm font-bold">Admin Control Panel</p>
              </div>
              <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                {(
                  [
                    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                    { id: "properties", label: "Property Approvals", icon: Building2 },
                    { id: "leads", label: "Enquiries & Leads", icon: MessageSquare },
                    { id: "users", label: "User Management", icon: Users },
                  ] as { id: AdminTab; label: string; icon: typeof LayoutDashboard }[]
                ).map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                        activeTab === item.id
                          ? "bg-[#1E1E1E] text-white"
                          : "text-[#6B7280] hover:bg-[#FFF8F8] hover:text-[#1E1E1E]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main */}
          <main className="flex-1 space-y-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Total Buyers", value: "12,540" },
                { label: "Total Sellers", value: "1,820" },
                { label: "Published Properties", value: "14,200" },
                { label: "Pending Approvals", value: "24" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm"
                >
                  <p className="text-xl font-extrabold text-[#1E1E1E] sm:text-2xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">{s.label}</p>
                </div>
              ))}
            </div>

            {(activeTab === "dashboard" || activeTab === "properties") && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">Pending Property Approvals</h2>
                <div className="mt-4 space-y-3 text-xs">
                  {[
                    { id: "PROP-901", title: "3 BHK Duplex, Ayodhya Bypass", status: "Under Review" },
                    { id: "PROP-902", title: "Residential Plot, Kolar Road", status: "Pending" },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] p-3.5"
                    >
                      <div>
                        <p className="font-bold">{item.title}</p>
                        <p className="text-[#6B7280]">{item.id} • {item.status}</p>
                      </div>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#0F766E] px-3 py-1.5 font-bold text-white"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Approve
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {(activeTab === "dashboard" || activeTab === "leads") && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">Recent Enquiries &amp; CRM</h2>
                <p className="mt-2 text-xs text-[#6B7280]">
                  ENQ-1042 • Rahul Sharma • Interested in Arera Colony • Priority: High
                </p>
              </section>
            )}

            {activeTab === "users" && (
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold">User Management</h2>
                <p className="mt-2 text-xs text-[#6B7280]">
                  Manage Buyers, Sellers, Agents, Builders, and Relationship Managers.
                </p>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
