document.addEventListener("DOMContentLoaded", () => {
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "../index.html";
    return;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const filterBulan = document.getElementById("filterBulan");

  const totalPaguEl = document.getElementById("totalPagu");
  const totalRealisasiEl = document.getElementById("totalRealisasi");
  const sisaAnggaranEl = document.getElementById("sisaAnggaran");
  const persentaseEl = document.getElementById("persentaseRealisasi");
  const jumlahKegiatanEl = document.getElementById("jumlahKegiatan");
  const ringkasanEl = document.getElementById("ringkasanKegiatan");

  const kegiatanList = window.dataKegiatan || [];
  const realisasiList = window.dataRealisasiBulanan || [];

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Number(angka) || 0);

  const getStatus = (persentase) => {
    if (persentase <= 0) {
      return { text: "Belum Terealisasi", color: "#D92D20", key: "belum" };
    }
    if (persentase < 50) {
      return { text: "Rendah", color: "#F2A30F", key: "rendah" };
    }
    if (persentase < 80) {
      return { text: "Sedang", color: "#0072BC", key: "sedang" };
    }
    return { text: "Tinggi", color: "#12A150", key: "tinggi" };
  };

  const hitungTotalPagu = () =>
    kegiatanList.reduce((total, k) => total + (Number(k.pagu) || 0), 0);

  const hitungRealisasiBulan = (bulan) =>
    realisasiList
      .filter((r) => r.bulan === bulan)
      .reduce((total, r) => total + (Number(r.nominalRealisasi) || 0), 0);

  const hitungRealisasiPerKegiatan = (bulan) => {
    const map = {};
    kegiatanList.forEach((k) => {
      map[k.kode] = 0;
    });
    realisasiList
      .filter((r) => r.bulan === bulan)
      .forEach((r) => {
        if (map[r.kodeKegiatan] !== undefined) {
          map[r.kodeKegiatan] += Number(r.nominalRealisasi) || 0;
        }
      });
    return map;
  };

  const hitungPersentaseKegiatan = (kegiatan, realisasi) => {
    const pagu = Number(kegiatan.pagu) || 0;
    if (pagu <= 0) return 0;
    return (realisasi / pagu) * 100;
  };

  const potongLabel = (label, max = 20) =>
    label.length > max ? `${label.slice(0, max)}...` : label;

  const renderStats = (bulan) => {
    const totalPagu = hitungTotalPagu();
    const totalRealisasi = hitungRealisasiBulan(bulan);
    const sisa = totalPagu - totalRealisasi;
    const persentase = totalPagu > 0 ? (totalRealisasi / totalPagu) * 100 : 0;

    totalPaguEl.textContent = formatRupiah(totalPagu);
    totalRealisasiEl.textContent = formatRupiah(totalRealisasi);
    sisaAnggaranEl.textContent = formatRupiah(sisa);
    persentaseEl.textContent = `${persentase.toFixed(2)}%`;
    jumlahKegiatanEl.textContent = String(kegiatanList.length);
  };

  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.color = "#667085";

  const chartBaseOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: { boxWidth: 12, boxHeight: 12, padding: 16 }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.dataset.label}: ${formatRupiah(ctx.parsed.y)}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "#EFF1F4" },
        ticks: {
          callback: (value) => {
            if (value >= 1_000_000_000) return `${value / 1_000_000_000} M`;
            if (value >= 1_000_000) return `${value / 1_000_000} Jt`;
            if (value >= 1_000) return `${value / 1_000} Rb`;
            return value;
          }
        }
      },
      x: { grid: { display: false } }
    }
  };

  const renderBarChart = (bulan) => {
    const canvas = document.getElementById("chartBar");
    if (!canvas) return;

    const realisasiMap = hitungRealisasiPerKegiatan(bulan);
    const labels = kegiatanList.map((k) => potongLabel(k.namaKegiatan));
    const paguData = kegiatanList.map((k) => Number(k.pagu) || 0);
    const realisasiData = kegiatanList.map((k) => realisasiMap[k.kode] || 0);

    if (window.chartBarInstance) {
      window.chartBarInstance.destroy();
    }

    window.chartBarInstance = new Chart(canvas, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Pagu",
            data: paguData,
            backgroundColor: "#C9DFF0",
            borderRadius: 4,
            maxBarThickness: 28
          },
          {
            label: "Realisasi",
            data: realisasiData,
            backgroundColor: "#0072BC",
            borderRadius: 4,
            maxBarThickness: 28
          }
        ]
      },
      options: chartBaseOptions
    });
  };

  const renderDonutChart = (bulan) => {
    const canvas = document.getElementById("chartDonut");
    if (!canvas) return;

    const realisasiMap = hitungRealisasiPerKegiatan(bulan);
    const statusCount = { belum: 0, rendah: 0, sedang: 0, tinggi: 0 };

    kegiatanList.forEach((k) => {
      const realisasi = realisasiMap[k.kode] || 0;
      const persentase = hitungPersentaseKegiatan(k, realisasi);
      statusCount[getStatus(persentase).key] += 1;
    });

    const labelMap = {
      belum: "Belum Terealisasi",
      rendah: "Rendah",
      sedang: "Sedang",
      tinggi: "Tinggi"
    };
    const colorMap = {
      belum: "#D92D20",
      rendah: "#F2A30F",
      sedang: "#0072BC",
      tinggi: "#12A150"
    };
    const keys = Object.keys(statusCount);

    if (window.chartDonutInstance) {
      window.chartDonutInstance.destroy();
    }

    window.chartDonutInstance = new Chart(canvas, {
      type: "doughnut",
      data: {
        labels: keys.map((k) => labelMap[k]),
        datasets: [
          {
            data: keys.map((k) => statusCount[k]),
            backgroundColor: keys.map((k) => colorMap[k]),
            borderColor: "#FFFFFF",
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: {
          legend: {
            position: "bottom",
            labels: { boxWidth: 12, boxHeight: 12, padding: 16 }
          }
        }
      }
    });
  };

  const renderRingkasan = (bulan) => {
    if (!ringkasanEl) return;

    const realisasiMap = hitungRealisasiPerKegiatan(bulan);
    const daftar = kegiatanList.map((k) => ({
      nama: k.namaKegiatan,
      kode: k.kode,
      realisasi: realisasiMap[k.kode] || 0
    }));

    if (!daftar.length) {
      ringkasanEl.innerHTML = '<li class="summary-empty">Tidak ada data kegiatan.</li>';
      return;
    }

    const sorted = [...daftar].sort((a, b) => b.realisasi - a.realisasi);
    const tertinggi = sorted[0];
    const terendah = sorted[sorted.length - 1];

    const buatBaris = (label, item, classNominal) => {
      const li = document.createElement("li");

      const wrapKiri = document.createElement("div");
      const labelEl = document.createElement("span");
      labelEl.className = "text-muted text-sm";
      labelEl.textContent = label;

      const namaEl = document.createElement("div");
      namaEl.className = "text-main font-semibold";
      namaEl.textContent = `${item.nama} (${item.kode})`;

      wrapKiri.appendChild(labelEl);
      wrapKiri.appendChild(namaEl);

      const nominalEl = document.createElement("span");
      nominalEl.className = `text-currency ${classNominal}`;
      nominalEl.textContent = formatRupiah(item.realisasi);

      li.appendChild(wrapKiri);
      li.appendChild(nominalEl);
      return li;
    };

    ringkasanEl.innerHTML = "";
    ringkasanEl.appendChild(buatBaris("Realisasi Tertinggi", tertinggi, "text-success"));
    ringkasanEl.appendChild(buatBaris("Realisasi Terendah", terendah, "text-danger"));
  };

  const renderAll = (bulan) => {
    renderStats(bulan);
    renderBarChart(bulan);
    renderDonutChart(bulan);
    renderRingkasan(bulan);
  };

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("isLoggedIn");
      sessionStorage.removeItem("currentUser");
      window.location.href = "../index.html";
    });
  }

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      const isOpen = sidebar.classList.contains("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (filterBulan) {
    filterBulan.addEventListener("change", (event) => {
      renderAll(event.target.value);
    });
  }

  document.fonts
    .load('12px "Plus Jakarta Sans"')
    .catch(() => {})
    .then(() => renderAll(filterBulan?.value || "Januari"));
});