"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

const querySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().email("Enter a valid email address"),
  userType: z.enum(["Buyer", "Seller"]),
  category: z.enum([
    "Property Related",
    "Listing Related",
    "Payment Related",
    "Document & Verification",
    "Site Visit",
    "Technical Support",
    "Other",
  ]),
  description: z.string().min(10, "Please describe your query"),
});

type QueryValues = z.infer<typeof querySchema>;

export default function ContactPage() {
  const form = useForm<QueryValues>({
    resolver: zodResolver(querySchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      userType: "Buyer",
      category: "Property Related",
      description: "",
    },
  });

  const onSubmit = (data: QueryValues) => {
    const ticketId = `TKT-${data.userType.slice(0, 3).toUpperCase()}-2026`;
    toast.success(
      `Support Ticket ${ticketId} submitted! Status: Submitted. Our team will reach out shortly.`
    );
    form.reset();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Contact Info */}
        <div className="space-y-4 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-bold text-[#1E1E1E]">
            Contact &amp; Support
          </h1>
          <p className="text-sm text-[#6B7280]">
            Have a question or need assistance with a property, site visit, or
            document? Reach out to 2XPROPERTIES Support.
          </p>

          <div className="space-y-3 pt-2 text-sm text-[#1E1E1E]">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
              MP Nagar Zone II, Bhopal, Madhya Pradesh 462011
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#0F766E]" />
              +91 98765 43210
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#0F766E]" />
              support@2xproperty.com
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#0F766E]" />
              Mon – Sat: 9:30 AM – 7:00 PM
            </p>
          </div>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Support
          </a>
        </div>

        {/* Submit a Query */}
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8 lg:col-span-2"
        >
          <h2 className="text-xl font-bold text-[#1E1E1E]">Submit a Query</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <input
                {...form.register("fullName")}
                placeholder="Full Name"
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
              />
              {form.formState.errors.fullName && (
                <p className="mt-1 text-xs text-[#B91C1C]">
                  {form.formState.errors.fullName.message}
                </p>
              )}
            </div>
            <div>
              <input
                {...form.register("mobile")}
                placeholder="10-digit Mobile Number"
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
              />
              {form.formState.errors.mobile && (
                <p className="mt-1 text-xs text-[#B91C1C]">
                  {form.formState.errors.mobile.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <input
                type="email"
                {...form.register("email")}
                placeholder="Email Address"
                className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
              />
              {form.formState.errors.email && (
                <p className="mt-1 text-xs text-[#B91C1C]">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>
            <select
              {...form.register("userType")}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
            >
              <option value="Buyer">Buyer</option>
              <option value="Seller">Seller</option>
            </select>
            <select
              {...form.register("category")}
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
            >
              <option value="Property Related">Property Related</option>
              <option value="Listing Related">Listing Related</option>
              <option value="Payment Related">Payment Related</option>
              <option value="Document & Verification">
                Document &amp; Verification
              </option>
              <option value="Site Visit">Site Visit</option>
              <option value="Technical Support">Technical Support</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <textarea
              {...form.register("description")}
              rows={4}
              placeholder="Describe your query or issue..."
              className="w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
            />
            {form.formState.errors.description && (
              <p className="mt-1 text-xs text-[#B91C1C]">
                {form.formState.errors.description.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#FF2D2D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E02424]"
          >
            <Send className="h-4 w-4 text-[#FFE5E5]" />
            Submit Query
          </button>
        </form>
      </div>
    </div>
  );
}
