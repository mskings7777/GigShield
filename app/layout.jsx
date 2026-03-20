import { Inter } from "next/font/google";
import "./globals.css";
import MobileFrame from "@/components/MobileFrame";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "GigShield | AI Income Protection",
  description: "Parametric income insurance for gig delivery workers in India.",
  manifest: "/manifest.json",
  themeColor: "#0B0E14",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black`}>
        <MobileFrame>
          {children}
        </MobileFrame>
      </body>
    </html>
  );
}
