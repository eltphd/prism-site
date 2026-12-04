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
  title: "PRISM Art Week — Summer 2026",
  description:
    "PRISM Art Week was a free week of art for teens 13–19 at David's UCC in Canal Winchester, OH, July 13–17, 2026. The program has ended for this year.",
  openGraph: {
    title: "PRISM Art Week — Summer 2026",
    description:
      "A free week of art for teens 13–19. July 13–17, 2026 · David's UCC, Canal Winchester, OH. Wrapped for this year.",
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
