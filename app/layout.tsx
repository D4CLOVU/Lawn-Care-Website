import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TEXT, CONTACT } from "@/config/site.config";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: `${TEXT.en.businessName} | Mobile Lawn Care in San Antonio, TX`,
  description: TEXT.en.heroSubheadline,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.className} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-gray-900 antialiased">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[100] focus-visible:rounded-lg focus-visible:bg-green-700 focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-white"
        >
          Skip to main content
        </a>
        {children}
        {/* Structured data helps this page show up in local Google searches. */}
        <script
          type="application/ld+json"
          // Safe: built from our own static config, not user input.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: TEXT.en.businessName,
              description: TEXT.en.heroSubheadline,
              telephone: CONTACT.phoneRaw,
              areaServed: "San Antonio, TX",
            }).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
