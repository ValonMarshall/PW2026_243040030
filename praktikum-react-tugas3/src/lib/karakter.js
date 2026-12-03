// lib/karakter.js
// Fungsi bantu untuk membaca data/karakter.js. Biasanya TIDAK perlu diedit.
import { daftarKarakter } from '@/data/karakter';
import { infoFaksi, deskripsiBawaan } from '@/data/faksi';

const POLA_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FIELD_WAJIB = ['id', 'nama', 'faksi', 'gambar', 'ringkasan', 'deskripsi'];

// Validasi dijalankan sekali saat modul dimuat. Jika ada yang salah, `npm run dev`
// atau `npm run build` berhenti dengan pesan yang menunjuk karakter bermasalah.
function validasi(daftar) {
  const sudahAda = new Set();

  daftar.forEach((k, i) => {
    const lokasi = `data/karakter.js, karakter ke-${i + 1}${
      k?.nama ? ` ("${k.nama}")` : ''
    }`;

    for (const field of FIELD_WAJIB) {
      if (typeof k[field] !== 'string' || k[field].trim() === '') {
        throw new Error(`[${lokasi}] field "${field}" wajib diisi dengan teks.`);
      }
    }
    if (!POLA_ID.test(k.id)) {
      throw new Error(
        `[${lokasi}] id "${k.id}" tidak valid. Pakai huruf kecil, angka, dan tanda minus saja (contoh: "nama-karakter").`,
      );
    }
    if (sudahAda.has(k.id)) {
      throw new Error(`[${lokasi}] id "${k.id}" dipakai lebih dari sekali.`);
    }
    sudahAda.add(k.id);

    if (
      k.tingkat !== undefined &&
      !(Number.isInteger(k.tingkat) && k.tingkat >= 1 && k.tingkat <= 6)
    ) {
      throw new Error(`[${lokasi}] tingkat harus bilangan bulat 1 sampai 6.`);
    }
    if (!k.gambar.startsWith('/')) {
      throw new Error(
        `[${lokasi}] gambar harus diawali "/" (path dari folder public), contoh "/karakter/nama.png".`,
      );
    }
  });
}

validasi(daftarKarakter);

export const semuaKarakter = daftarKarakter;

export function buatSlug(teks) {
  return teks
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function ambilKarakter(id) {
  return semuaKarakter.find((k) => k.id === id);
}

// Posisi, total, serta karakter sebelum/sesudah. Dipakai di halaman detail.
export function ambilTetangga(id) {
  const indeks = semuaKarakter.findIndex((k) => k.id === id);
  return {
    nomor: indeks + 1,
    total: semuaKarakter.length,
    sebelumnya: indeks > 0 ? semuaKarakter[indeks - 1] : null,
    berikutnya:
      indeks < semuaKarakter.length - 1 ? semuaKarakter[indeks + 1] : null,
  };
}

// Daftar faksi dibentuk otomatis dari field `faksi` tiap karakter,
// urutannya mengikuti kemunculan pertama di data/karakter.js.
export function daftarFaksi() {
  const peta = new Map();
  for (const k of semuaKarakter) {
    if (!peta.has(k.faksi)) {
      peta.set(k.faksi, {
        nama: k.faksi,
        slug: buatSlug(k.faksi),
        deskripsi: infoFaksi[k.faksi]?.deskripsi ?? deskripsiBawaan,
        anggota: [],
      });
    }
    peta.get(k.faksi).anggota.push(k);
  }
  return [...peta.values()];
}

// Hanya field yang dibutuhkan kartu. Dipakai sebelum data dikirim ke
// Client Component supaya teks deskripsi panjang tidak ikut terkirim ke browser.
export function ringkasKarakter(k) {
  return {
    id: k.id,
    nama: k.nama,
    faksi: k.faksi,
    peran: k.peran ?? '',
    tingkat: k.tingkat,
    gambar: k.gambar,
  };
}
