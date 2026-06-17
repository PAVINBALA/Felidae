import type { Metadata } from "next";
import { Cormorant_Garamond, Space_Mono, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import AmbientAudio from "@/components/AmbientAudio";
import LenisProvider from "@/components/LenisProvider";
import TransitionProvider from "@/components/TransitionProvider";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"],
  weight: ["300", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant"
});

const spaceMono = Space_Mono({ 
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-space-mono"
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "FELIDAE",
  description: "A quiet soul drifting through the endless void, seeking the warmth of a sliver of sunlight and a gentle hand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${spaceMono.variable} ${inter.variable} antialiased bg-black text-white`}
      >
        <LenisProvider>
          <TransitionProvider>
            <CustomCursor />
            {children}
            <Footer />
            <AmbientAudio />
          </TransitionProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
