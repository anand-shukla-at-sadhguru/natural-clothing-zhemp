import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ISHA — Uncompromised Luxury. Unapologetically Natural.",
  description:
    "Premium sustainable clothing crafted from the finest natural fibers — organic cotton, merino wool, hemp, and linen. Zero synthetics. Zero compromise.",
  openGraph: {
    title: "ISHA — Premium Natural Clothing",
    description:
      "Luxury fashion that respects your skin and the planet. Made exclusively from organic cotton, merino wool, hemp, and linen.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
