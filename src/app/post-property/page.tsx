"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ImagePlus,
  TrendingUp,
} from "lucide-react";

const SUBTYPES: Record<string, string[]> = {
  Residential: [
    "Single House",
    "Independent House",
    "Duplex",
    "Villa",
    "Flat",
    "Apartment",
    "Residential Plot",
  ],
  Commercial: ["Office", "Showroom", "Commercial Land", "Shop"],
  Agricultural: ["Agricultural Land", "Farmhouse"],
};

const AMENITIES_LIST = [
  "24x7 Water Supply",
  "Power Backup",
  "Lift / Elevator",
  "Covered Parking",
  "CCTV Surveillance",
  "Gated Community",
  "Modular Kitchen",
  "Swimming Pool",
  "Gymnasium",
  "Garden / Park",
];

const postPropertySchema = z.object({
  category: z.enum(["Residential", "Commercial", "Agricultural"]),
  subtype: z.string().min(1, "Select property subtype"),
  city: z.string().min(2, "City is required"),
  locality: z.string().min(2, "Locality is required"),
  address: z.string().min(5, "Complete address is required"),
  landmark: z.string().optional(),
  expectedPrice: z.string().min(1, "Expected price is required"),
  priceType: z.enum(["Fixed Price", "Negotiable"]),
  listedBy: z.enum(["Owner", "Agent", "Broker", "Builder", "Developer"]),
  sellerName: z.string().min(2, "Seller name is required"),
  contactNumber: z.string().regex(/^[6-9]\d{9}$/, "Valid 10-digit mobile required"),
  sellingTimeline: z.enum([
    "Within 1 Month",
    "Within 3 Months",
    "Within 6 Months",
    "Custom Duration",
  ]),
  plotArea: z.string().optional(),
  builtUpArea: z.string().optional(),
  carpetArea: z.string().optional(),
  bhk: z.string().optional(),
  bathrooms: z.string().optional(),
  facing: z.string().optional(),
  furnishing: z.string().optional(),
  constructionStatus: z.enum(["Ready to Move", "Under Construction"]),
  description: z.string().min(20, "Please provide at least 20 characters"),
});

type PostPropertyValues = z.infer<typeof postPropertySchema>;

const STEPS = [
  "Basic Details",
  "Technical Details",
  "Photos & Description",
  "Review & Submit",
];

export default function PostPropertyPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([
    "24x7 Water Supply",
    "Covered Parking",
  ]);
  const [showValuation, setShowValuation] = useState(false);

  const form = useForm<PostPropertyValues>({
    resolver: zodResolver(postPropertySchema),
    defaultValues: {
      category: "Residential",
      subtype: "Flat",
      city: "Bhopal",
      locality: "",
      address: "",
      landmark: "",
      expectedPrice: "",
      priceType: "Negotiable",
      listedBy: "Owner",
      sellerName: "",
      contactNumber: "",
      sellingTimeline: "Within 3 Months",
      plotArea: "",
      builtUpArea: "",
      carpetArea: "",
      bhk: "3 BHK",
      bathrooms: "2",
      facing: "East",
      furnishing: "Semi-Furnished",
      constructionStatus: "Ready to Move",
      description: "",
    },
  });

  const category = useWatch({ control: form.control, name: "category" });
  const values = useWatch({ control: form.control });

  const toggleAmenity = (item: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(item) ? prev.filter((a) => a !== item) : [...prev, item]
    );
  };

  const handleNext = async () => {
    if (step === 0) {
      const ok = await form.trigger([
        "category",
        "subtype",
        "city",
        "locality",
        "address",
        "expectedPrice",
        "sellerName",
        "contactNumber",
      ]);
      if (!ok) return;
    }
    if (step === 2) {
      const ok = await form.trigger(["description"]);
      if (!ok) return;
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  const onSubmit = (data: PostPropertyValues) => {
    toast.success(
      `Property "${data.subtype} in ${data.locality}" submitted! Status: Submitted (Under Review).`
    );
    router.push("/dashboard");
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1E1E1E]">
          Post Your Property
        </h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          List your property on 2XPROPERTIES in 4 simple steps.
        </p>

        {/* Stepper */}
        <div className="mt-6 grid grid-cols-4 gap-2">
          {STEPS.map((label, idx) => (
            <div key={label} className="flex flex-col gap-1.5">
              <div
                className={`h-2 rounded-full transition ${
                  idx <= step ? "bg-[#FF2D2D]" : "bg-[#E5E7EB]"
                }`}
              />
              <span
                className={`text-[11px] font-semibold sm:text-xs ${
                  idx <= step ? "text-[#FF2D2D]" : "text-[#6B7280]"
                }`}
              >
                {idx + 1}. {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8"
      >
        <motion.div
          key={step}
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* STEP 1: BASIC DETAILS */}
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#1E1E1E]">
                Step 1: Basic Property Details
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Property Category
                  </label>
                  <select
                    {...form.register("category")}
                    onChange={(e) => {
                      const val = e.target.value as PostPropertyValues["category"];
                      form.setValue("category", val);
                      form.setValue("subtype", SUBTYPES[val][0]);
                    }}
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Agricultural">Agricultural</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Property Type / Subtype
                  </label>
                  <select
                    {...form.register("subtype")}
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  >
                    {SUBTYPES[category].map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    City
                  </label>
                  <input
                    {...form.register("city")}
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Area / Locality
                  </label>
                  <input
                    {...form.register("locality")}
                    placeholder="e.g. Kolar Road, Arera Colony"
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                  {form.formState.errors.locality && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {form.formState.errors.locality.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Complete Property Address
                </label>
                <input
                  {...form.register("address")}
                  placeholder="House/Flat No., Street, Society..."
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                />
                {form.formState.errors.address && (
                  <p className="mt-1 text-xs text-[#B91C1C]">
                    {form.formState.errors.address.message}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Expected Selling Price (₹)
                  </label>
                  <input
                    type="number"
                    {...form.register("expectedPrice")}
                    placeholder="e.g. 7500000"
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                  {form.formState.errors.expectedPrice && (
                    <p className="mt-1 text-xs text-[#B91C1C]">
                      {form.formState.errors.expectedPrice.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Price Type
                  </label>
                  <select
                    {...form.register("priceType")}
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="Negotiable">Negotiable</option>
                    <option value="Fixed Price">Fixed Price</option>
                  </select>
                </div>
              </div>

              {/* Property Valuation Tool */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-[#FF2D2D]">
                    <TrendingUp className="h-4 w-4 text-[#0F766E]" />
                    Property Valuation Tool
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowValuation((v) => !v)}
                    className="rounded-lg bg-[#FF2D2D] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {showValuation ? "Hide Estimate" : "Check Market Value"}
                  </button>
                </div>
                {showValuation && (
                  <p className="mt-2 text-xs text-[#6B7280]">
                    Estimated Bhopal market range for {values.subtype} in{" "}
                    {values.locality || "your locality"}: ₹68,00,000 – ₹78,50,000
                    (indicative).
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Listed By
                  </label>
                  <select
                    {...form.register("listedBy")}
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  >
                    <option value="Owner">Owner</option>
                    <option value="Agent">Agent</option>
                    <option value="Broker">Broker</option>
                    <option value="Builder">Builder</option>
                    <option value="Developer">Developer</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Seller Name
                  </label>
                  <input
                    {...form.register("sellerName")}
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Contact Number
                  </label>
                  <input
                    {...form.register("contactNumber")}
                    placeholder="10-digit mobile"
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: TECHNICAL DETAILS */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#1E1E1E]">
                Step 2: Technical Property Details
              </h2>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Plot Area (Sq. Ft.)
                  </label>
                  <input
                    {...form.register("plotArea")}
                    placeholder="e.g. 1500"
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Built-up Area (Sq. Ft.)
                  </label>
                  <input
                    {...form.register("builtUpArea")}
                    placeholder="e.g. 1350"
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-[#6B7280]">
                    Carpet Area (Sq. Ft.)
                  </label>
                  <input
                    {...form.register("carpetArea")}
                    placeholder="e.g. 1150"
                    className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>

              {category === "Residential" && (
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      BHK
                    </label>
                    <select
                      {...form.register("bhk")}
                      className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                    >
                      <option value="1 BHK">1 BHK</option>
                      <option value="2 BHK">2 BHK</option>
                      <option value="3 BHK">3 BHK</option>
                      <option value="4 BHK">4 BHK</option>
                      <option value="4+ BHK">4+ BHK</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      Furnishing Status
                    </label>
                    <select
                      {...form.register("furnishing")}
                      className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                    >
                      <option value="Furnished">Furnished</option>
                      <option value="Semi-Furnished">Semi-Furnished</option>
                      <option value="Unfurnished">Unfurnished</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#6B7280]">
                      Construction Status
                    </label>
                    <select
                      {...form.register("constructionStatus")}
                      className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                    >
                      <option value="Ready to Move">Ready to Move</option>
                      <option value="Under Construction">Under Construction</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Amenities &amp; Facilities
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {AMENITIES_LIST.map((item) => {
                    const selected = selectedAmenities.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleAmenity(item)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                          selected
                            ? "bg-[#FF2D2D] text-white"
                            : "border border-[#E5E7EB] bg-[#FFF8F8] text-[#1E1E1E]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: PHOTOS & DESCRIPTION */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#1E1E1E]">
                Step 3: Property Photos &amp; Description
              </h2>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  "Main Property Image",
                  "Exterior Images",
                  "Interior / Rooms",
                ].map((slot) => (
                  <label
                    key={slot}
                    className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB] bg-[#FFF8F8] p-6 text-center transition hover:border-[#0F766E]"
                  >
                    <ImagePlus className="h-6 w-6 text-[#0F766E]" />
                    <span className="mt-2 text-xs font-semibold text-[#1E1E1E]">
                      {slot}
                    </span>
                    <input type="file" accept="image/*" className="hidden" />
                  </label>
                ))}
              </div>

              <div>
                <label className="text-xs font-semibold text-[#6B7280]">
                  Detailed Property Description
                </label>
                <textarea
                  {...form.register("description")}
                  rows={4}
                  placeholder="Describe layout, construction quality, nearby landmarks, and special features..."
                  className="mt-1 w-full rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-3 py-2.5 text-sm outline-none"
                />
                {form.formState.errors.description && (
                  <p className="mt-1 text-xs text-[#B91C1C]">
                    {form.formState.errors.description.message}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & SUBMIT */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#1E1E1E]">
                Step 4: Review &amp; Submit Listing
              </h2>
              <div className="space-y-2 rounded-2xl border border-[#E5E7EB] bg-[#FFF8F8] p-5 text-sm">
                <p>
                  <span className="font-semibold">Category:</span>{" "}
                  {values.category} ({values.subtype})
                </p>
                <p>
                  <span className="font-semibold">Location:</span>{" "}
                  {values.locality}, {values.city}
                </p>
                <p>
                  <span className="font-semibold">Expected Price:</span> ₹
                  {values.expectedPrice} ({values.priceType})
                </p>
                <p>
                  <span className="font-semibold">Listed By:</span>{" "}
                  {values.listedBy} — {values.sellerName} ({values.contactNumber})
                </p>
                <p>
                  <span className="font-semibold">Amenities:</span>{" "}
                  {selectedAmenities.join(", ")}
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Navigation Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-[#E5E7EB] pt-5">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#FFF8F8] px-4 py-2.5 text-sm font-semibold text-[#FF2D2D] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF2D2D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E02424]"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF2D2D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#E02424]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#FFE5E5]" />
              Submit Listing
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
