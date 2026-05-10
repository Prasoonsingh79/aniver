import type { Metadata } from "next";
import { Playfair_Display, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair-display',
});

const greatVibes = Great_Vibes({ 
  weight: "400", 
  subsets: ["latin"],
  variable: '--font-great-vibes',
});

const poppins = Poppins({ 
  weight: ["300", "400", "500", "600"], 
  subsets: ["latin"],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: "Shubham & Prabha - Our Love Story",
  description: "A premium cinematic anniversary website for Shubham and Prabha",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${playfair.variable} ${greatVibes.variable} ${poppins.variable} font-poppins bg-deepBlack text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
