import React from "react";
import "./globals.scss";
import type { Metadata } from "next";
import Script from "next/script";

import { Inter, Raleway } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: "Lucir - The Ultimate Link-in-Bio Solution",
  description:
    "Lucir is the perfect link-in-bio solution for creators, enabling you to manage all your links, sell digital products, offer courses, and book 1:1 sessions seamlessly.",
  metadataBase: new URL("https://lucir.io"),
  openGraph: {
    type: "website",
    url: "https://lucir.io",
    title: "Lucir - The Ultimate Link-in-Bio Solution",
    description:
      "Lucir is the perfect link-in-bio solution for creators. Manage all your links, sell digital products, offer courses, and book 1:1 sessions seamlessly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucir - The Ultimate Link-in-Bio Solution",
    description:
      "Lucir is the ultimate link-in-bio platform for creators, helping you manage links, sell digital products, host 1:1 sessions, and offer courses effortlessly."
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [
    "link in bio",
    "digital products",
    "creator tools",
    "course sales",
    "1:1 sessions",
    "webinars",
    "lucir.io",
  ],
  authors: [{ name: "Lucir" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html className={`${inter.variable} ${raleway.variable}`}>
      <head>
        <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
      </head>
      <body
        style={{
          fontFamily: "Bricolage Grotesque",
          fontOpticalSizing: "auto",
          fontWeight: 200,
          fontStyle: "normal",
        }}
      >
        {children}
      </body>
    </html>
  );
}
