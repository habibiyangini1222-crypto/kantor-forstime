/**
 * ✏️ UBAH DI SINI: nama kantor, ruangan, agen, jadwal, dan data contoh.
 * Semua yang tampil di kantor diambil dari file ini. Nama dan angka di bawah fiktif.
 */

import laporanAgen from './laporan.json';
import type { GayaId } from './gaya/daftar';

export const KANTOR = {
  nama: 'forstime',
  /** Baris kecil di bawah nama (mis. nama perusahaan). */
  subjudul: 'Kantor AI',
};

/**
 * Gaya 3D kantor (lihat README, "Ganti gaya 3D"): 'asli' | 'clay' | 'felt' | 'voxel' | 'vinyl' | 'diorama' | 'kayu' |
 * 'stickman' | 'pulau' | 'toko' | 'menara' | 'taman' | 'gedung30' | 'hologram' | 'angkringan' | 'pecellele' | 'bakso'. Bisa ditimpa lewat ?gaya=<id> atau pemilih di layar.
 */
export const GAYA: GayaId = 'asli';
/** Tombol pemilih gaya di pojok kanan bawah. false = sembunyikan (mis. untuk video final). */
export const TAMPIL_PEMILIH_GAYA = true;

/**
 * Empat ruangan dari kiri ke kanan; gedung lebarnya tetap 14 m (x −7…7). Lebar ruangan ikut `x0`–`x1` (meter), lantainya
 * `warna`, karpetnya `karpet`. `terbuka: true` = tanpa sekat di sisi kanan ruangan itu (menyatu dengan ruangan sebelahnya).
 * Keuangan dan Operasional sengaja menyatu: di tengahnya ada Mission Board, pantry kopi, dan sofa untuk semua agen.
 */
export const RUANGAN = [
  { key: 'bizdev', label: 'Bizdev', x0: -7, x1: -3.5, warna: '#e9d9c4', karpet: '#e4572e', terbuka: false },
  { key: 'keuangan', label: 'Keuangan', x0: -3.5, x1: 0, warna: '#efe3cf', karpet: '#f2b134', terbuka: true },
  { key: 'operasional', label: 'Operasional', x0: 0, x1: 3.5, warna: '#ece0cd', karpet: '#2a9d8f', terbuka: false },
  { key: 'studio', label: 'Studio', x0: 3.5, x1: 7, warna: '#e3d6c6', karpet: '#3a86ff', terbuka: false },
] as const;
export type RoomKey = (typeof RUANGAN)[number]['key'];

export interface Agen {
  key: string;
  nama: string;
  /** Tugasnya, satu baris. */
  tugas: string;
  ruang: RoomKey;
  /** Warna baju. */
  warna: string;
  /** Posisi meja (x kiri–kanan −7…7, z belakang–depan −3…3). */
  x: number;
  z: number;
}

/**
 * Dua belas agen (nama dan tugas contoh; ganti sesukamu). Posisi meja jangan bertumpuk: meja selebar 1,4 m, baris belakang
 * z = −1,4, baris depan z = 1,2. Bagian tengah (x −1,9…1,9) dikosongkan untuk Mission Board, pantry, dan sofa.
 */
export const AGEN: Agen[] = [
  // Bizdev (4)
  { key: 'raka', nama: 'Raka', tugas: 'Cari tender', ruang: 'bizdev', warna: '#e4572e', x: -6.15, z: -1.4 },
  { key: 'sekar', nama: 'Sekar', tugas: 'Cari klien', ruang: 'bizdev', warna: '#2a9d8f', x: -4.35, z: -1.4 },
  { key: 'gilang', nama: 'Gilang', tugas: 'Riset pasar', ruang: 'bizdev', warna: '#8e6bd8', x: -6.15, z: 1.2 },
  { key: 'bima', nama: 'Bima', tugas: 'Tindak lanjut klien', ruang: 'bizdev', warna: '#d17a22', x: -4.35, z: 1.2 },
  // Keuangan (2)
  { key: 'riska', nama: 'Riska', tugas: 'Keuangan & email', ruang: 'keuangan', warna: '#f2b134', x: -2.65, z: -1.4 },
  { key: 'nadia', nama: 'Nadia', tugas: 'Invoice & tagihan', ruang: 'keuangan', warna: '#c9a227', x: -2.65, z: 1.2 },
  // Operasional (2)
  { key: 'dimas', nama: 'Dimas', tugas: 'Jadwal & proyek', ruang: 'operasional', warna: '#1d7874', x: 2.65, z: -1.4 },
  { key: 'tari', nama: 'Tari', tugas: 'Layanan pelanggan', ruang: 'operasional', warna: '#4cc9a4', x: 2.65, z: 1.2 },
  // Studio (4)
  { key: 'esok', nama: 'Esok', tugas: 'Konsep acara', ruang: 'studio', warna: '#3a86ff', x: 4.35, z: -1.4 },
  { key: 'lita', nama: 'Lita', tugas: 'Desain', ruang: 'studio', warna: '#ff5d8f', x: 6.15, z: -1.4 },
  { key: 'fajar', nama: 'Fajar', tugas: 'Video & animasi', ruang: 'studio', warna: '#5b5bd6', x: 4.35, z: 1.2 },
  { key: 'maya', nama: 'Maya', tugas: 'Naskah & konten', ruang: 'studio', warna: '#e056b3', x: 6.15, z: 1.2 },
];

export type Aktivitas = 'kerja' | 'laporan' | 'belajar';

/** Jadwal kerja (WIB). `agen: '*'` = semua agen. `hari` 1 = Senin … 7 = Minggu. `menit` = lama tampil. */
export const JADWAL: { agen: string[] | '*'; mulai: string; menit: number; hari: number[]; aktivitas: Aktivitas; label: string }[] = [
  { agen: ['riska'], mulai: '07:32', menit: 25, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'merapikan email pagi…' },
  { agen: ['nadia'], mulai: '07:40', menit: 25, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cek invoice & tagihan…' },
  { agen: ['dimas'], mulai: '07:46', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'menyusun jadwal proyek…' },
  { agen: ['tari'], mulai: '07:51', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'menjawab pesan pelanggan…' },
  { agen: ['raka'], mulai: '07:57', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'radar tender…' },
  { agen: ['sekar'], mulai: '08:05', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'cari calon klien…' },
  { agen: ['gilang'], mulai: '08:12', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'riset pasar…' },
  { agen: ['riska'], mulai: '08:18', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'menyisir email lama…' },
  { agen: ['bima'], mulai: '08:20', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'menindaklanjuti klien…' },
  { agen: ['esok'], mulai: '08:24', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'menyusun konsep acara…' },
  { agen: ['lita'], mulai: '08:28', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'membuat desain…' },
  { agen: ['fajar'], mulai: '08:32', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'mengedit video…' },
  { agen: ['maya'], mulai: '08:36', menit: 30, hari: [1, 2, 3, 4, 5], aktivitas: 'kerja', label: 'menulis naskah konten…' },
  { agen: '*', mulai: '15:42', menit: 25, hari: [1, 2, 3, 4, 5], aktivitas: 'laporan', label: 'menulis laporan harian…' },
  { agen: '*', mulai: '20:00', menit: 120, hari: [1, 2, 3, 4, 5, 6, 7], aktivitas: 'belajar', label: 'belajar malam…' },
];

/** Jam kantor: di luar jadwal, agen "siap menerima perintah" (atau ngopi, lihat papan, ngobrol). */
export const JAM_KANTOR = { buka: '07:30', tutup: '18:00' };

export interface Laporan {
  /** Ringkasan hari ini (gelembung di atas kepala). */
  ringkasan?: string;
  /** Butir yang menunggu keputusanmu (tanda "!" dan Mission Board). */
  menunggu?: string[];
  /** Butir mendesak (mejanya berkedip). */
  mendesak?: string[];
  /** Angka hari ini (Mission Board). Jangan isi nominal uang kalau videonya mau dibagikan. */
  angka?: { label: string; nilai: string }[];
}

/**
 * Laporan hari ini per agen. Ini data contoh; untuk data asli, isi dari API/JSON agenmu (lihat README, "Sambungkan agen
 * asli").
 */
export const LAPORAN: Record<string, Laporan> = laporanAgen;

/** Timelapse: satu hari dalam tiga babak (detik = lama tiap babak di video). */
export const BABAK = [
  { dari: '07:28', sampai: '08:44', detik: 12, judul: 'Pagi · radar & email' },
  { dari: '15:36', sampai: '16:10', detik: 9, judul: 'Sore · laporan harian' },
  { dari: '19:52', sampai: '20:26', detik: 9, judul: 'Malam · belajar' },
];
