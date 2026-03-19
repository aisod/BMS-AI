import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BMS AI - Business Management AI Powered by AISOD",
  description: "Namibia's only fully offline-capable business management system that evolves into full AI autonomy. Start traditional, scale with AI.",
  keywords: "BMS, Business Management System, AI, AISOD, Namibia, Offline, Point of Sale, CRM, ERP",
  openGraph: {
    title: "BMS AI - Business Management AI Powered by AISOD",
    description: "Namibia's only fully offline-capable business management system that evolves into full AI autonomy.",
    type: "website",
    url: "https://www.bmsai.com.na",
  },
  icons: {
    icon: [
      {
        url: '/favicon.png',
        type: 'image/png',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
