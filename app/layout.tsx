import type { Metadata } from "next";
import { Archivo_Black, Courier_Prime } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-courier-prime",
});

export const metadata: Metadata = {
  title: "PRISM — Summer 2026 Results",
  description:
    "PRISM was a free, drop-in summer program for teens 13–19 at David's UCC in Canal Winchester, OH. Two cohorts in June and July 2026 reached 16 teens against a goal of ten. Here is what happened.",
  openGraph: {
    title: "PRISM — Summer 2026 Results",
    description:
      "A free summer program for teens 13–19 at David's UCC, Canal Winchester, OH. 16 teens reached across two cohorts. Not one came from a flyer.",
    url: "https://prism.feelingsunplugged.com",
    siteName: "PRISM",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivoBlack.variable} ${courierPrime.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
