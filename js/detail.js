document.addEventListener("DOMContentLoaded", () => {
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "../index.html";
    return;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const idKegiatan = urlParams.get("id");
  
  const bulan = urlParams.get("bulan") || "Januari";
  const allKegiatan = window.getDataKegiatanLengkap(bulan); 
  const kegiatan = allKegiatan.find(k => k.kode === idKegiatan);

  if (!kegiatan) {
    alert("Data kegiatan tidak ditemukan di URL!");
    window.location.href = "kegiatan.html";
    return;
  }

  const totalRealisasi = kegiatan.realisasiBulanIni;
  const sisa = kegiatan.sisa;
  const persentase = kegiatan.persentase;
  const status = kegiatan.status;

  document.getElementById("detailNamaKegiatan").textContent = kegiatan.namaKegiatan;
  document.getElementById("detailKodeKegiatan").textContent = kegiatan.kode;
  
  const badge = document.getElementById("detailStatusBadge");
  badge.textContent = status.label;
  badge.className = `badge ${status.colorClass}`;

  document.getElementById("detailPagu").textContent = window.formatRupiah(kegiatan.pagu);
  document.getElementById("detailRealisasi").textContent = window.formatRupiah(totalRealisasi);
  document.getElementById("detailSisa").textContent = window.formatRupiah(sisa);
  document.getElementById("detailPersentase").textContent = window.formatPersen(persentase);
  document.getElementById("detailProgressLabel").textContent = `${window.formatPersen(persentase)} dari pagu telah terserap (${bulan})`;

  const progressBar = document.getElementById("detailProgressBar");
  progressBar.style.width = `${Math.min(persentase, 100)}%`;
  
  if (status.colorClass === "status-danger") progressBar.style.backgroundColor = "#D92D20";
  else if (status.colorClass === "status-warning") progressBar.style.backgroundColor = "#F2A30F";
  else if (status.colorClass === "status-info") progressBar.style.backgroundColor = "#0072BC";
  else progressBar.style.backgroundColor = "#12A150";

  const subList = document.getElementById("detailSubKegiatanList");
  const subs = (window.dataSubKegiatan || []).filter(s => s.kodeKegiatan === idKegiatan);
  
  if (subs.length === 0) {
    subList.innerHTML = `<li class="summary-empty">Tidak ada sub-kegiatan terkait.</li>`;
  } else {
    subList.innerHTML = subs.map(s => `
      <li>
        <span class="font-mono text-muted text-sm">${s.kodeSub}</span>
        <span class="font-semibold">${s.namaSub}</span>
      </li>
    `).join("");
  }

  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.color = "#667085";

  const renderChart = () => {
    const ctx = document.getElementById('chartDetail').getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Pagu', 'Realisasi'],
        datasets: [{
          data: [kegiatan.pagu, totalRealisasi],
          backgroundColor: ['#C9DFF0', '#0072BC'],
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { callback: (val) => window.formatRupiah(val) } }
        }
      }
    });
  };

  document.fonts
    .load('12px "Plus Jakarta Sans"')
    .catch(() => {})
    .then(renderChart);

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    sessionStorage.removeItem("isLoggedIn");
    window.location.href = "../index.html";
  });
});