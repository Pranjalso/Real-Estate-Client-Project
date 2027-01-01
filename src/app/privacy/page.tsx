export default function PrivacyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      body: "We collect personal information (name, mobile number, email), property information, transaction records, and technical usage data to operate the platform.",
    },
    {
      title: "2. How We Use Information",
      body: "Information is used to manage user accounts, display verified listings, connect buyers and sellers, coordinate site visits, and send important updates.",
    },
    {
      title: "3. Information Sharing & Security",
      body: "Data is shared only with authorized team members, relevant buyers/sellers for property communication, or legal authorities when required. Sensitive documents are restricted.",
    },
    {
      title: "4. User Rights",
      body: "Users may request access, correction, or deletion of their personal data, or withdraw communication consent at any time by contacting support@2xproperty.com.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-10">
        <h1 className="text-3xl font-bold text-[#1E1E1E]">Privacy Policy</h1>
        <p className="mt-2 text-sm text-[#6B7280]">
          Last updated: December 2026 • 2XPROPERTIES
        </p>

        <div className="mt-8 space-y-6">
          {sections.map((sec) => (
            <section key={sec.title}>
              <h2 className="text-lg font-bold text-[#FF2D2D]">{sec.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
