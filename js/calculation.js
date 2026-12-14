(function () {
  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Number(angka) || 0);

  const formatPersen = (angka) => {
    const value = Number(angka) || 0;
    const rounded = Math.round(value * 100) / 100;
    return `${String(rounded).replace(".", ",")}%`;
  };

  const getStatusRealisasi = (persentase) => {
    const value = Number(persentase) || 0;
    if (value <= 0) {
      return { label: "Belum Terealisasi", colorClass: "status-danger" };
    }
    if (value < 50) {
      return { label: "Rendah", colorClass: "status-warning" };
    }
    if (value < 80) {
      return { label: "Sedang", colorClass: "status-info" };
    }
    return { label: "Tinggi", colorClass: "status-success" };
  };

  const hitungRealisasiBulan = (kodeKegiatan, bulan) => {
    const data = window.dataRealisasiBulanan || [];
    return data
      .filter((r) => r.kodeKegiatan === kodeKegiatan && r.bulan === bulan)
      .reduce((total, r) => total + (Number(r.nominalRealisasi) || 0), 0);
  };

  const getDataKegiatanLengkap = (bulan) => {
    const kegiatanList = window.dataKegiatan || [];
    return kegiatanList.map((kegiatan) => {
      const pagu = Number(kegiatan.pagu) || 0;
      const realisasiBulanIni = hitungRealisasiBulan(kegiatan.kode, bulan);
      const sisa = pagu - realisasiBulanIni;
      const persentase = pagu > 0 ? (realisasiBulanIni / pagu) * 100 : 0;
      return {
        ...kegiatan,
        pagu,
        realisasiBulanIni,
        sisa,
        persentase,
        status: getStatusRealisasi(persentase)
      };
    });
  };

  const getRingkasanDashboard = (bulan) => {
    const dataLengkap = getDataKegiatanLengkap(bulan);
    const totalPagu = dataLengkap.reduce((total, k) => total + k.pagu, 0);
    const totalRealisasi = dataLengkap.reduce(
      (total, k) => total + k.realisasiBulanIni,
      0
    );
    const sisaAnggaran = totalPagu - totalRealisasi;
    const persentaseTotal =
      totalPagu > 0 ? (totalRealisasi / totalPagu) * 100 : 0;

    return {
      totalPagu,
      totalRealisasi,
      sisaAnggaran,
      persentaseTotal,
      jumlahKegiatan: dataLengkap.length
    };
  };

  window.formatRupiah = formatRupiah;
  window.formatPersen = formatPersen;
  window.getStatusRealisasi = getStatusRealisasi;
  window.hitungRealisasiBulan = hitungRealisasiBulan;
  window.getDataKegiatanLengkap = getDataKegiatanLengkap;
  window.getRingkasanDashboard = getRingkasanDashboard;
})();