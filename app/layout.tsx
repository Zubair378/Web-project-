import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Ever After | Swiss Destination Weddings", template: "%s | Ever After" },
  description: "Discover remarkable wedding venues, alpine scenery and a thoughtful planning studio for your destination celebration.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Navbar/>{children}<Footer/></body></html>;
}
