import type { Metadata, Viewport } from "next";
import "./globals.css";
import { WEDDING_CONFIG } from "@/config/wedding";

export const metadata: Metadata = {
  title: `សិរីសួស្តីអាពាហ៍ពិពាហ៍ | ${WEDDING_CONFIG.couple.groomKh} & ${WEDDING_CONFIG.couple.brideKh}`,
  description: `សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការ ${WEDDING_CONFIG.couple.groomKh} និង ${WEDDING_CONFIG.couple.brideKh} នៅ${WEDDING_CONFIG.date.displayKh}។`,
  openGraph: {
    title: `សិរីសួស្តីអាពាហ៍ពិពាហ៍ | ${WEDDING_CONFIG.couple.groomKh} & ${WEDDING_CONFIG.couple.brideKh}`,
    description: `${WEDDING_CONFIG.date.displayKh} — ${WEDDING_CONFIG.date.displayEn}`,
    type: "website",
    images: [
      {
        url: "/images/couple-hero.jpg",
        width: 900,
        height: 1200,
        alt: `${WEDDING_CONFIG.couple.groomEn} & ${WEDDING_CONFIG.couple.brideEn} Cambodian Wedding`,
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e64980",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Kantumruy+Pro:wght@300;400;500;600;700&family=Moul&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-pink-300/60 selection:text-[#4a192c]">
        {children}
      </body>
    </html>
  );
}
