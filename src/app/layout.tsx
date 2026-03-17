import type { Metadata } from "next";
import { Montserrat, Playfair_Display, Open_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Prestige Protective Films | Window Tinting, PPF, Ceramic Coating in Michigan",
  description:
    "Prestige Protective Films offers professional window tinting, paint protection film, ceramic coating, vinyl wrapping, and wheel powder coating in Waterford Township, MI. Call (248) 230-8858.",
  keywords:
    "window tinting service Michigan, paint protection film, ceramic coating, vinyl wrapping, wheel powder coating, Waterford Township MI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${playfair.variable} ${openSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
