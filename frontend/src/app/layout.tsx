import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "EduForge LMS | Learn Without Limits",
  description: "A modern, scalable Learning Management System for students and instructors.",
  keywords: ["LMS", "learning management system", "online courses", "education platform"],
  openGraph: {
    title: "EduForge LMS",
    description: "Learn Without Limits – A scalable LMS for the modern age.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
