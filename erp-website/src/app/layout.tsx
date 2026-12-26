import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CursorBubbles } from "@/components/custom/cursor-bubbles";

// Load fonts
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://www.nexspiretechnologies.in"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Nexspire Technologies | Software, Websites and Growth Solutions",
    template: "%s | Nexspire Technologies",
  },
  description:
    "Nexspire Technologies builds society and business software, premium websites, digital business cards, and social media growth bundles.",
  openGraph: {
    title: "Nexspire Technologies",
    description:
      "Software products, websites, digital cards, and social media bundles for modern businesses.",
    url: "https://www.nexspiretechnologies.in",
    siteName: "Nexspire Technologies",
    type: "website",
    images: [
      {
        url: "/nt_logo.png",
        alt: "Nexspire Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexspire Technologies",
    description:
      "Software products, websites, digital cards, and social media bundles for modern businesses.",
    images: ["/nt_logo.png"],
  },
  verification: {
    other: {
      "business-profile-verification":
        "hWvt0c3Hfa0yVv9Qjc_dWeUrqDEQ_ZofFwknXZNb1R0",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <CursorBubbles />
        {children}
      </body>
    </html>
  );
}
