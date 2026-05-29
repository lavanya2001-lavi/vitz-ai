import { Inter, Manrope } from "next/font/google";
import { SITE_METADATA } from "@/constants";
import { Navbar, Footer } from "@/components/layout";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

export default function RootLayout({ children }) {
  return (
    // No "dark" class — brand colors are always fixed via CSS variables.
    // color-scheme: dark is set in globals.css on html element.
    <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased overflow-x-hidden`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden w-full relative">
        <Navbar />
        <main className="flex-grow flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
