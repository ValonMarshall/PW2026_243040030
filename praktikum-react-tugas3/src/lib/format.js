// lib/format.js
// Fungsi format kecil yang aman dipakai di Client Component
// (sengaja dipisah dari lib/karakter.js agar data karakter tidak ikut terkirim ke browser).
export function formatNomor(n, panjang = 3) {
  return String(n).padStart(panjang, '0');
}
