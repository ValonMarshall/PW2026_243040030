// app/layout.js
import { Chakra_Petch, Barlow, IBM_Plex_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import { situs } from "@/data/situs";
import "./globals.css";

const chakra = Chakra_Petch({
  variable: "--font-chakra",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: `${situs.nama} — ${situs.subjudul}`,
    template: `%s — ${situs.nama}`,
  },
  description: `Katalog karakter ${situs.namaGame}: gambar, faksi, dan keterangan lengkap tiap karakter. Dibuat dengan Next.js 16 dan App Router.`,
};

// Viewport: lebar mengikuti perangkat, warna bilah browser HP, dan area aman (notch)
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#03060a",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${chakra.variable} ${barlow.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 2xl:max-w-[88rem]">
          {children}
        </main>

        <footer className="border-t border-line bg-void/90">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-6 2xl:max-w-[88rem]">
            <p className="kode">
              {situs.nama} &copy; {situs.tahun}
            </p>
            <div className="flex items-center gap-4">
              <span className="kode text-dim">Node 7F-A2 · v1.0</span>
              <span className="barcode w-24" aria-hidden="true" />
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
