import type { Metadata } from "next";
import { Hurricane, Cormorant_Garamond, Jost, Poppins } from "next/font/google";
import "./globals.css";
import ScrollRestore from "@/components/ScrollRestore";

const hurricane = Hurricane({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-hurricane",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const jost = Jost({
  weight: ["200", "300"],
  subsets: ["latin"],
  variable: "--font-jost",
});

const poppins = Poppins({
  weight: ["300", "400"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Rishigowtham A — Full Stack Developer",
  description: "Portfolio of Rishigowtham A — full stack developer building end-to-end web products, from interface and motion to APIs and data.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hurricane.variable} ${cormorant.variable} ${jost.variable} ${poppins.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full">
        <ScrollRestore />
        {children}
      </body>
    </html>
  );
}
