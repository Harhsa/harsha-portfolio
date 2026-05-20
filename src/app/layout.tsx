import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Harsha Vardhan Dasari — Security-Focused AI Engineer",
  description:
    "Building secure AI-powered systems, scalable backend architectures, and intelligent engineering solutions. Portfolio of Harsha Vardhan Dasari — AI/ML Engineer, Cybersecurity Specialist, and Backend Developer.",
  keywords: [
    "AI Engineer",
    "Cybersecurity",
    "Machine Learning",
    "Backend Developer",
    "Python",
    "YOLOv8",
    "Security Engineer",
    "Full Stack",
    "Portfolio",
  ],
  authors: [{ name: "Harsha Vardhan Dasari" }],
  openGraph: {
    title: "Harsha Vardhan Dasari — Security-Focused AI Engineer",
    description:
      "Building secure AI-powered systems, scalable backend architectures, and intelligent engineering solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark antialiased" suppressHydrationWarning>
      <body className="min-h-screen bg-bg-primary text-text-primary" suppressHydrationWarning>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
