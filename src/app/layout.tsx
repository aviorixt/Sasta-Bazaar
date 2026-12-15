import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrototypeBanner from "@/components/PrototypeBanner";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Sasta Bazzar | Kids Ride-on Cars, Scooters & Toys",
  description:
    "Explore children's electric ride-on cars, scooters, toy bikes, jeeps and more at Sasta Bazzar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${poppins.variable}`}>
     <body>
      <CartProvider>
       <PrototypeBanner />
       <Header />
       {children}
       <Footer />
      </CartProvider>
     </body>
    </html>
  );
}
