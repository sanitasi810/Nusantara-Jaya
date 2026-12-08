import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Hotel Nusantara Jaya | Mewah & Elegan di Pusat Kota",
  description: "Hotel Nusantara Jaya menawarkan pengalaman menginap mewah dengan nuansa wayang Nusantara. Kamar nyaman, fasilitas lengkap, dan pelayanan prima.",
  openGraph: {
    title: "Hotel Nusantara Jaya",
    description: "Hotel mewah dengan nuansa wayang Nusantara di pusat kota.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={inter.variable}>
      <body className="min-h-screen bg-cream-50 antialiased selection:bg-gold-500 selection:text-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var saved=localStorage.getItem('hnj_theme');if(saved==='dark'||(!saved&&window.matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')})();`,
          }}
        />
      </body>
    </html>
  );
}
