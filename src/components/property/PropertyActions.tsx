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
    `Hi, I am interested in "${propertyTitle}" (ID: ${propertyId}) on Nivaas Bhopal.`
  );

  return (
    <div className="mt-6 space-y-3">
      {/* Call Now & WhatsApp */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="tel:+919876543210"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#4A3020] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#633F28]"
        >
          <Phone className="h-4 w-4 text-[#FFC978]" />
          Call Now
        </a>
        <a
          href={`https://wa.me/919876543210?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl border border-[#6F8F72] bg-[#6F8F72]/10 px-4 py-3 text-sm font-semibold text-[#1E1B18] transition hover:bg-[#6F8F72]/20"
        >
          <MessageCircle className="h-4 w-4 text-[#6F8F72]" />
          WhatsApp
        </a>
      </div>

      {/* Schedule Site Visit Dialog */}
      <Dialog open={visitOpen} onOpenChange={setVisitOpen}>
        <DialogTrigger className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#EBDDD1] bg-white px-4 py-3 text-sm font-semibold text-[#4A3020] transition hover:border-[#F2994A] hover:bg-[#FFF8F1]">
          <Calendar className="h-4 w-4 text-[#F2994A]" />
          Schedule a Site Visit
        </DialogTrigger>
        <DialogContent className="border-[#EBDDD1] bg-[#FFF8F1] sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1E1B18]">
              Schedule a Site Visit
            </DialogTitle>
            <DialogDescription className="text-[#7A6A5D]">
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
                className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {visitForm.formState.errors.fullName && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {visitForm.formState.errors.fullName.message}
                </p>
              )}
            </div>
            <div>
              <input
                {...visitForm.register("mobile")}
                placeholder="10-digit Mobile Number"
                className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {visitForm.formState.errors.mobile && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {visitForm.formState.errors.mobile.message}
                </p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <input
                  type="date"
                  {...visitForm.register("visitDate")}
                  className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
                />
                {visitForm.formState.errors.visitDate && (
                  <p className="mt-1 text-xs text-[#E06B5D]">
                    {visitForm.formState.errors.visitDate.message}
                  </p>
                )}
              </div>
              <select
                {...visitForm.register("visitTime")}
                className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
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
              className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2 text-sm text-[#1E1B18] outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#4A3020] py-2.5 text-sm font-semibold text-white transition hover:bg-[#633F28]"
            >
              Submit Site Visit Request
            </button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Send Enquiry Dialog */}
      <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <DialogTrigger className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#EBDDD1] bg-white px-4 py-3 text-sm font-semibold text-[#4A3020] transition hover:border-[#F2994A] hover:bg-[#FFF8F1]">
          <Send className="h-4 w-4 text-[#F2994A]" />
          Send Enquiry
        </DialogTrigger>
        <DialogContent className="border-[#EBDDD1] bg-[#FFF8F1] sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#1E1B18]">
              Property Enquiry
            </DialogTitle>
            <DialogDescription className="text-[#7A6A5D]">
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
                className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {enquiryForm.formState.errors.fullName && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {enquiryForm.formState.errors.fullName.message}
                </p>
              )}
            </div>
            <div>
              <input
                {...enquiryForm.register("mobile")}
                placeholder="10-digit Mobile Number"
                className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
              />
              {enquiryForm.formState.errors.mobile && (
                <p className="mt-1 text-xs text-[#E06B5D]">
                  {enquiryForm.formState.errors.mobile.message}
                </p>
              )}
            </div>
            <select
              {...enquiryForm.register("enquiryType")}
              className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2.5 text-sm text-[#1E1B18] outline-none"
            >
              <option value="Interested in Buying">Interested in Buying</option>
              <option value="Need More Information">Need More Information</option>
              <option value="Request a Callback">Request a Callback</option>
            </select>
            <textarea
              {...enquiryForm.register("message")}
              rows={2}
              placeholder="Message / Additional Requirements"
              className="w-full rounded-xl border border-[#EBDDD1] bg-white px-3 py-2 text-sm text-[#1E1B18] outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#4A3020] py-2.5 text-sm font-semibold text-white transition hover:bg-[#633F28]"
            >
              Submit Enquiry
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
