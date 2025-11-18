import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from 'next/font/google';
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '700'], // specify the weights you need
  subsets: ['latin'], // specify the subsets you need
});

export const metadata: Metadata = {
  title: {
    template: "%s - Toko Alkes",
    default: "Toko Alkes - Beli alkes darimana saja dan kapan saja",
  },
  description: "Beli alkes darimana saja dan kapan saja",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.className}>
      <body>
       <Header/> {children}
       <Footer/>
      </body>
    </html>
  );
}
