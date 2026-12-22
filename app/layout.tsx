import type { Metadata } from "next";
import { garamond, grotesk } from "@/app/fonts";
import { BagProvider } from "@/components/bag";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurelle — Fine Jewelry",
  description: "Fine jewelry in recycled gold and traceable stones, made by hand.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${garamond.variable} ${grotesk.variable} h-full`}>
      <body className="min-h-full bg-[#f3eee6] font-grotesk text-[#1d1b18]">
        <BagProvider>{children}</BagProvider>
      </body>
    </html>
  );
}
