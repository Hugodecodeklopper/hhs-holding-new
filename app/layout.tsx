import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "HHS Holding — Consulting · System Building · E-commerce",
  description: "We design and build the digital infrastructure that powers ambitious businesses. Consulting, System Building, and E-commerce solutions.",
  keywords: ["consulting", "system building", "e-commerce", "digital transformation", "automation"],
  authors: [{ name: "HHS Holding" }],
  openGraph: {
    title: "HHS Holding",
    description: "Consulting · System Building · E-commerce",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

