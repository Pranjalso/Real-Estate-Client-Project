export default function TermsPage() {
  const sections = [
    {
      title: "1. Introduction",
      body: "Welcome to 2x property. By accessing or using our platform, you agree to comply with these Terms & Conditions.",
    },
    {
      title: "2. User Registration & Accounts",
      body: "Users must provide accurate information, complete mobile number verification, and maintain password confidentiality. Duplicate or misleading accounts are prohibited.",
    },
    {
      title: "3. Buyer & Seller Responsibilities",
      body: "Buyers should verify property details before making purchase decisions. Sellers must provide accurate property information, genuine images, and have legal authority to list the property.",
    },
    {
      title: "4. Property Listings & Verification",
      body: "All submitted listings are subject to platform review. Listing approval does not automatically guarantee clear legal title or ownership.",
    },
    {
      title: "5. Prohibited Activities",
      body: "Fake property listings, false ownership claims, forged documents, and fraudulent transactions are strictly prohibited and may result in account suspension.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#EBDDD1] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-bold text-[#1E1B18]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-[#7A6A5D]">
          Last updated: December 2026 • 2x property
        </p>

        <div className="mt-8 space-y-6">
          {sections.map((sec) => (
            <section key={sec.title}>
              <h2 className="text-lg font-bold text-[#4A3020]">{sec.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#7A6A5D]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
