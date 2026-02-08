"use client";

import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { PageTransition } from "@/components/animations/PageTransition";
import { usePathname } from "next/navigation";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <html lang="en" className="dark">
      <head>
        <title>VitalityAI - AI-Powered Wellness</title>
        <meta name="description" content="AI-powered fitness and wellness platform for your optimal health journey" />
      </head>
      <body
        className={`${outfit.variable} ${dmSans.variable} font-body antialiased bg-background text-foreground`}
      >
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-0 md:ml-20 lg:ml-64 min-h-screen">
            <PageTransition key={pathname}>
              {children}
            </PageTransition>
          </main>
        </div>
      </body>
    </html>
  );
}
