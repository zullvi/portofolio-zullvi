import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zullvi Indra Pradana — Personal Portfolio",
  description:
    "Personal portfolio Zullvi Indra Pradana, lulusan/mahasiswa Teknik Informatika Universitas Wahid Hasyim. Menampilkan profil, kompetensi, pendidikan, pengalaman, dan karya profesional untuk kebutuhan karier.",
  keywords: [
    "Zullvi Indra Pradana",
    "Personal Portfolio",
    "Teknik Informatika",
    "Universitas Wahid Hasyim",
    "CV",
    "Profil Profesional",
  ],
  authors: [{ name: "Zullvi Indra Pradana" }],
  openGraph: {
    title: "Zullvi Indra Pradana — Personal Portfolio",
    description:
      "Portofolio profesional Zullvi Indra Pradana — Teknik Informatika, Universitas Wahid Hasyim.",
    type: "website",
    locale: "id_ID",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${outfit.variable} ${jetbrainsMono.variable} h-full scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-white text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900"
      >
        {children}
      </body>
    </html>
  );
}
