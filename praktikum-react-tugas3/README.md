# ARCNET — Katalog Karakter Game (Next.js 16)

Katalog karakter game bertema biru-hitam futuristik (terminal arsip). Dibuat
dengan Next.js 16 App Router + Tailwind CSS 4 mengikuti struktur Modul 3
Praktikum Web.

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:3000
npm run build    # uji build produksi
```

Butuh Node.js 20.9 atau lebih baru.

## Yang paling sering diedit

| Tujuan                              | File                      |
| ----------------------------------- | ------------------------- |
| Tambah / ubah / hapus karakter      | `data/karakter.js`        |
| Deskripsi faksi                     | `data/faksi.js`           |
| Nama situs, nama game, sapaan       | `data/situs.js`           |
| Gambar karakter                     | `public/karakter/`        |
| Warna & font tema                   | `app/globals.css` (`@theme`) |

Tampilan responsif untuk HP, tablet, laptop, dan monitor besar (breakpoint Tailwind
`sm 640 / md 768 / lg 1024 / 2xl 1536`).

Panduan lengkap ada di dokumen **Dokumentasi-ARCNET.docx**.

## Menambah karakter (ringkas)

1. Taruh gambar potret (rasio 3:4) di `public/karakter/nama-karakter.png`.
2. Salin satu blok `{ ... }` di `data/karakter.js`, ubah `id` (unik, huruf kecil
   dan tanda minus), `nama`, `faksi`, `gambar`, `ringkasan`, `deskripsi`.
3. Simpan. Kartu, halaman detail, dan halaman faksi muncul otomatis.

## Struktur

```
app/
  layout.js            Root Layout (font, Navbar, footer)
  page.js              /               Beranda
  faksi/page.js        /faksi          Halaman statis
  tentang/page.js      /tentang        Halaman statis
  karakter/
    layout.js          Nested Layout (pita protokol akses)
    page.js            /karakter       Arsip + filter
    [id]/page.js       /karakter/<id>  Dynamic Route (await params)
  not-found.js         Halaman 404
components/            Navbar, FilterKarakter, TombolPantau, JamTerminal (client)
                       KartuKarakter, GambarKarakter, PipTingkat, JudulHalaman
data/                  karakter.js, faksi.js, situs.js
lib/                   karakter.js (helper + validasi), format.js
public/karakter/       gambar karakter
```
