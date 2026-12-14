const dataPengguna = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    role: "Admin",
    namaLengkap: "Administrator Monitoring Anggaran"
  }
];

const dataKegiatan = [
  { kode: "KGT-001", namaKegiatan: "Penyusunan Rencana Anggaran", pagu: 150000000 },
  { kode: "KGT-002", namaKegiatan: "Koordinasi Perencanaan Anggaran", pagu: 250000000 },
  { kode: "KGT-003", namaKegiatan: "Pengendalian dan Evaluasi Anggaran", pagu: 180000000 },
  { kode: "KGT-004", namaKegiatan: "Penyusunan Dokumen Anggaran", pagu: 120000000 },
  { kode: "KGT-005", namaKegiatan: "Administrasi Pengelolaan Anggaran", pagu: 100000000 },
  { kode: "KGT-006", namaKegiatan: "Monitoring dan Pelaporan Keuangan", pagu: 200000000 },
  { kode: "KGT-007", namaKegiatan: "Pengembangan Sistem Informasi Anggaran", pagu: 300000000 },
  { kode: "KGT-008", namaKegiatan: "Bimbingan Teknis Pengelolaan Keuangan", pagu: 90000000 },
  { kode: "KGT-009", namaKegiatan: "Audit Internal Anggaran", pagu: 160000000 }
];

const dataSubKegiatan = [
  { kodeSub: "SK-001", namaSub: "Penyusunan RKA", kodeKegiatan: "KGT-001" },
  { kodeSub: "SK-002", namaSub: "Verifikasi Rencana Anggaran", kodeKegiatan: "KGT-001" },
  { kodeSub: "SK-003", namaSub: "Koordinasi Penyusunan Anggaran", kodeKegiatan: "KGT-002" },
  { kodeSub: "SK-004", namaSub: "Evaluasi Realisasi Anggaran", kodeKegiatan: "KGT-003" },
  { kodeSub: "SK-005", namaSub: "Penyusunan Dokumen Pelaksanaan Anggaran", kodeKegiatan: "KGT-004" },
  { kodeSub: "SK-006", namaSub: "Pengelolaan Administrasi Anggaran", kodeKegiatan: "KGT-005" },
  { kodeSub: "SK-007", namaSub: "Monitoring Serapan Anggaran", kodeKegiatan: "KGT-006" },
  { kodeSub: "SK-008", namaSub: "Penyusunan Laporan Keuangan Berkala", kodeKegiatan: "KGT-006" },
  { kodeSub: "SK-009", namaSub: "Pengembangan Aplikasi Monitoring", kodeKegiatan: "KGT-007" },
  { kodeSub: "SK-010", namaSub: "Pemeliharaan Sistem Informasi Anggaran", kodeKegiatan: "KGT-007" },
  { kodeSub: "SK-011", namaSub: "Pelaksanaan Bimbingan Teknis Keuangan", kodeKegiatan: "KGT-008" },
  { kodeSub: "SK-012", namaSub: "Pemeriksaan Internal Anggaran", kodeKegiatan: "KGT-009" }
];

const dataRealisasiBulanan = [
  { id: 1, kodeKegiatan: "KGT-001", bulan: "Januari", tahun: 2026, nominalRealisasi: 0 },
  { id: 2, kodeKegiatan: "KGT-001", bulan: "Februari", tahun: 2026, nominalRealisasi: 12000000 },
  { id: 3, kodeKegiatan: "KGT-001", bulan: "Maret", tahun: 2026, nominalRealisasi: 8500000 },

  { id: 4, kodeKegiatan: "KGT-002", bulan: "Januari", tahun: 2026, nominalRealisasi: 45000000 },
  { id: 5, kodeKegiatan: "KGT-002", bulan: "Februari", tahun: 2026, nominalRealisasi: 38000000 },
  { id: 6, kodeKegiatan: "KGT-002", bulan: "Maret", tahun: 2026, nominalRealisasi: 52500000 },

  { id: 7, kodeKegiatan: "KGT-003", bulan: "Januari", tahun: 2026, nominalRealisasi: 32000000 },
  { id: 8, kodeKegiatan: "KGT-003", bulan: "Februari", tahun: 2026, nominalRealisasi: 28500000 },
  { id: 9, kodeKegiatan: "KGT-003", bulan: "Maret", tahun: 2026, nominalRealisasi: 41000000 },

  { id: 10, kodeKegiatan: "KGT-004", bulan: "Januari", tahun: 2026, nominalRealisasi: 0 },
  { id: 11, kodeKegiatan: "KGT-004", bulan: "Februari", tahun: 2026, nominalRealisasi: 0 },
  { id: 12, kodeKegiatan: "KGT-004", bulan: "Maret", tahun: 2026, nominalRealisasi: 18000000 },

  { id: 13, kodeKegiatan: "KGT-005", bulan: "Januari", tahun: 2026, nominalRealisasi: 22000000 },
  { id: 14, kodeKegiatan: "KGT-005", bulan: "Februari", tahun: 2026, nominalRealisasi: 25500000 },
  { id: 15, kodeKegiatan: "KGT-005", bulan: "Maret", tahun: 2026, nominalRealisasi: 30000000 },

  { id: 16, kodeKegiatan: "KGT-006", bulan: "Januari", tahun: 2026, nominalRealisasi: 0 },
  { id: 17, kodeKegiatan: "KGT-006", bulan: "Februari", tahun: 2026, nominalRealisasi: 15000000 },
  { id: 18, kodeKegiatan: "KGT-006", bulan: "Maret", tahun: 2026, nominalRealisasi: 32000000 },

  { id: 19, kodeKegiatan: "KGT-007", bulan: "Januari", tahun: 2026, nominalRealisasi: 88000000 },
  { id: 20, kodeKegiatan: "KGT-007", bulan: "Februari", tahun: 2026, nominalRealisasi: 92500000 },
  { id: 21, kodeKegiatan: "KGT-007", bulan: "Maret", tahun: 2026, nominalRealisasi: 95000000 },

  { id: 22, kodeKegiatan: "KGT-008", bulan: "Januari", tahun: 2026, nominalRealisasi: 0 },
  { id: 23, kodeKegiatan: "KGT-008", bulan: "Februari", tahun: 2026, nominalRealisasi: 0 },
  { id: 24, kodeKegiatan: "KGT-008", bulan: "Maret", tahun: 2026, nominalRealisasi: 0 },

  { id: 25, kodeKegiatan: "KGT-009", bulan: "Januari", tahun: 2026, nominalRealisasi: 18000000 },
  { id: 26, kodeKegiatan: "KGT-009", bulan: "Februari", tahun: 2026, nominalRealisasi: 26000000 },
  { id: 27, kodeKegiatan: "KGT-009", bulan: "Maret", tahun: 2026, nominalRealisasi: 34000000 }
];

if (typeof window !== "undefined") {
  window.dataPengguna = dataPengguna;
  window.dataKegiatan = dataKegiatan;
  window.dataSubKegiatan = dataSubKegiatan;
  window.dataRealisasiBulanan = dataRealisasiBulanan;
}