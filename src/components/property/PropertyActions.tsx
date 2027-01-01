"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { toast } from "sonner";
import { Calendar, MessageCircle, Phone, Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  enquiryType: z.enum([
    "Interested in Buying",
    "Need More Information",
    "Request a Callback",
  ]),
  message: z.string().optional(),
});

const siteVisitSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  mobile: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  visitDate: z.string().min(1, "Please select a preferred date"),
  visitTime: z.string().min(1, "Please select a preferred time"),
  notes: z.string().optional(),
});

type EnquiryForm = z.infer<typeof enquirySchema>;
type SiteVisitForm = z.infer<typeof siteVisitSchema>;

export function PropertyActions({
  propertyTitle,
  propertyId,
}: {
  propertyTitle: string;
  propertyId: string;
}) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);

  const enquiryForm = useForm<EnquiryForm>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      enquiryType: "Interested in Buying",
      message: "",
    },
  });

  const visitForm = useForm<SiteVisitForm>({
    resolver: zodResolver(siteVisitSchema),
    defaultValues: {
      fullName: "",
      mobile: "",
      visitDate: "",
      visitTime: "11:00 AM",
      notes: "",
    },
  });

  const onEnquirySubmit = (data: EnquiryForm) => {
    const id = `ENQ-${propertyId.toUpperCase()}`;
    toast.success(
      `Enquiry ${id} submitted! Our team will contact ${data.fullName} shortly.`
    );
    enquiryForm.reset();
    setEnquiryOpen(false);
  };

  const onVisitSubmit = (data: SiteVisitForm) => {
    const formattedDate = format(new Date(data.visitDate), "dd MMM yyyy");
    const id = `VIS-${propertyId.toUpperCase()}`;
    toast.success(
      `Site Visit ${id} requested for ${formattedDate} at ${data.visitTime}. Status: Pending Confirmation.`
    );
    visitForm.reset();
    setVisitOpen(false);
  };

  const whatsappText = encodeURIComponent(
    `Hi, I am interested in "${propertyTitle}" (ID: ${propertyId}) on 2XPROPERTIES.`
  );

  return (
    <div className="mt-6 space-y-3">
      {/* Call Now & WhatsApp */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="tel:+919876543210"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#FF2D2D] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#E02424]"
        >
          <Phone className="h-4 w-4 text-[#FFE5E5]" />
          Call Now
        </a>
        <a
          href={`https://wa.me/919876543210?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl border border-[#0F766E] bg-[#0F766E]/10 px-4 py-3 text-sm font-semibold text-[#1E1E1E] transition hover:bg-[#0F766E]/20"
        >
          <MessageCircle className="h-4 w-4 text-[#0F766E]" />
          WhatsApp
        </a>
      </div>

      {/* Schedule Site Visit Dialog */}
      <Dialog open={visitOpen} onOpenChange={setVisitOpen}>
        <DialogTrigger className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#FF2D2D] transition hover:border-[#0F766E] hover:bg-[#FFF8F8]">
          <Calendar className="h-4 w-4 text-[#0F766E]" />
          Schedule a Site Visit
        </DialogTrigger>
        <DialogContent className="border-[#E5E7EB] bg-[#FFF8F8] sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1E1E1E]">
              Schedule a Site Visit
            </DialogTitle>
            <DialogDescription className="text-[#6B7280]">
              {propertyTitle}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={visitForm.handleSubmit(onVisitSubmit)}
            className="mt-2 space-y-3"
          >
            <div>
              <input
                {...visitForm.register("fullName")}
                placeholder="Full Name"
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1E1E1E] outline-none"
              />
              {visitForm.formState.errors.fullName && (
                <p className="mt-1 text-xs text-[#B91C1C]">
                  {visitForm.formState.errors.fullName.message}
                </p>
              )}
            </div>
            <div>
              <input
                {...visitForm.register("mobile")}
                placeholder="10-digit Mobile Number"
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1E1E1E] outline-none"
              />
              {visitForm.formState.errors.mobile && (
                <p className="mt-1 text-xs text-[#B91C1C]">
                  {visitForm.formState.errors.mobile.message}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <input
                  type="date"
                  {...visitForm.register("visitDate")}
                  className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1E1E1E] outline-none"
                />
                {visitForm.formState.errors.visitDate && (
                  <p className="mt-1 text-xs text-[#B91C1C]">
                    {visitForm.formState.errors.visitDate.message}
                  </p>
                )}
              </div>
              <select
                {...visitForm.register("visitTime")}
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1E1E1E] outline-none"
              >
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:30 PM">04:30 PM</option>
              </select>
            </div>
            <textarea
              {...visitForm.register("notes")}
              rows={2}
              placeholder="Additional message (optional)"
              className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1E1E1E] outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#FF2D2D] py-2.5 text-sm font-semibold text-white transition hover:bg-[#E02424]"
            >
              Submit Site Visit Request
            </button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Send Enquiry Dialog */}
      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogTrigger className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-sm font-semibold text-[#FF2D2D] transition hover:border-[#0F766E] hover:bg-[#FFF8F8]">
          <Send className="h-4 w-4 text-[#0F766E]" />
          Send Enquiry
        </DialogTrigger>
        <DialogContent className="border-[#E5E7EB] bg-[#FFF8F8] sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1E1E1E]">
              Property Enquiry
            </DialogTitle>
            <DialogDescription className="text-[#6B7280]">
              {propertyTitle}
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={enquiryForm.handleSubmit(onEnquirySubmit)}
            className="mt-2 space-y-3"
          >
            <div>
              <input
                {...enquiryForm.register("fullName")}
                placeholder="Full Name"
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1E1E1E] outline-none"
              />
              {enquiryForm.formState.errors.fullName && (
                <p className="mt-1 text-xs text-[#B91C1C]">
                  {enquiryForm.formState.errors.fullName.message}
                </p>
              )}
            </div>
            <div>
              <input
                {...enquiryForm.register("mobile")}
                placeholder="10-digit Mobile Number"
                className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1E1E1E] outline-none"
              />
              {enquiryForm.formState.errors.mobile && (
                <p className="mt-1 text-xs text-[#B91C1C]">
                  {enquiryForm.formState.errors.mobile.message}
                </p>
              )}
            </div>
            <select
              {...enquiryForm.register("enquiryType")}
              className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm text-[#1E1E1E] outline-none"
            >
              <option value="Interested in Buying">Interested in Buying</option>
              <option value="Need More Information">Need More Information</option>
              <option value="Request a Callback">Request a Callback</option>
            </select>
            <textarea
              {...enquiryForm.register("message")}
              rows={2}
              placeholder="Message / Additional Requirements"
              className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1E1E1E] outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#FF2D2D] py-2.5 text-sm font-semibold text-white transition hover:bg-[#E02424]"
            >
              Submit Enquiry
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
