import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/src/components/Navbar";
import ContactModal from "@/src/components/ContactModal";
import Footer from "@/src/components/footer";


export const metadata: Metadata = {
  title: "Premium Digital Services",
  description: "Crafting digital realities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <Navbar />
        {children}
        <ContactModal />
        <Footer /> 
      </body>
    </html>
  );
}