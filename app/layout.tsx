import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eduvanca – Learn, Execute & Earn | Student Side Hustle & Skills",
  description:
    "Eduvanca empowers students with the Learn–Execute–Earn model. Build in-demand skills, work on real projects, and start a side hustle to earn 4-digit payouts — even before graduating. Practical, flexible, and designed for the digital economy.",
  icons: {
    icon: [{ url: "/Logo.png", type: "image/png" }],
    shortcut: "/Logo.png",
  },
  keywords: [
    "Eduvanca",
    "Learn Execute Earn",
    "student freelancing",
    "college skill development",
    "earn while learning",
    "digital skills training",
    "student entrepreneurship",
    "employment readiness",
    "career skills",
    "freelance marketplace",
    "side hustle",
    "college student side hustle",
    "earn 4 digit in single payout",
    "students earning money",
    "student side income",
    "college freelancing",
    "work while studying",
    "student financial independence",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/Logo.png" type="image/png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
