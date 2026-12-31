import type { Metadata } from "next";
import { Open_Sans, Titillium_Web } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingGradients } from "@/components/layout/FloatingGradients";
import { Providers } from "@/components/providers/Providers";

const openSans = Open_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const titilliumWeb = Titillium_Web({
  variable: "--font-serif-heading",
  subsets: ["latin"],
  weight: ["200", "300", "400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Nivaas Bhopal | Find Your Ideal Home in Bhopal",
  description:
    "Bhopal's smart real estate platform for verified apartments, duplexes, villas, plots, and commercial properties.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${titilliumWeb.variable} flex min-h-screen flex-col bg-[#FFF8F1] text-[#1E1B18] antialiased`}
      >
        <Providers>
          <FloatingGradients />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
