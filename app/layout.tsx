import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prep404 • Gamified Exam Preparation & Socratic AI Platform",
  description:
    "Master NSU, BRACU, IUB, AUST, UIU university admissions and competitive exams with real-time 1v1 PvP speed battles, 120 FPS KaTeX math typesetting, and Socratic AI tutoring.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0B0F19] text-[#F9FAFB] antialiased flex flex-col selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
