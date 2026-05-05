import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "SSP Products – Premium Wound Healing Products",
  description: "Delivering advanced wound care dressings and sprays trusted by healthcare professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth bg-[#0A0A0A]">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-[#0A0A0A] text-[#F5F5F5]`}>
        {children}
      </body>
    </html>
  );
}
