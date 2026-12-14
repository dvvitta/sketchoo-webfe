import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import ChatbotWidget from "@/components/chatbotWidget";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "SKETCHOO!",
  description: "Aplikasi belajar dan bermain anak",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
        <ChatbotWidget />
      </body>
    </html>
  );
}