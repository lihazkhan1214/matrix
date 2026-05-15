import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import { safeGetServerSession } from "@/lib/auth";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-hero-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Destiny Matrix",
    template: "%s · Destiny Matrix",
  },
  description: "A production-ready workspace for Destiny Matrix readings.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let session = null;
  try {
    session = await safeGetServerSession();
  } catch {
    session = null;
  }

  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="min-h-dvh font-sans antialiased">
        <Providers session={session}>{children}</Providers>
      </body>
    </html>
  );
}
