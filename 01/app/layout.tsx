import type { Metadata } from "next";
import "@/app/globals.css";
import "@fontsource-variable/plus-jakarta-sans";
import { Shell } from "@/components/shell";
import { searchEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: { default: "Profitable Digital Reseller Empire by ProfitNetwork", template: "%s | ProfitNetwork" },
  description: "The ProfitNetwork workspace for learning, discovering products, and building a digital product business.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><Shell index={searchEntries}>{children}</Shell></body>
    </html>
  );
}
