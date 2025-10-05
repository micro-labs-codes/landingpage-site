import type { Metadata } from "next";
import "./globals.css";
import { Urbanist, Inter } from "next/font/google";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Micro Labs",
  description:
    "Brief description of what your startup does and the problem it solves.",
  keywords: ["keyword1", "keyword2", "keyword3"],
  authors: [{ name: "Guru" }],
  openGraph: {
    title: "YourStartup - Tagline Here",
    description:
      "Brief description of what your startup does and the problem it solves.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${urbanist.variable} ${inter.variable}`}>
      <body className="font-inter">
        {" "}
        {/* Inter as default */}
        {children}
      </body>
    </html>
  );
}
