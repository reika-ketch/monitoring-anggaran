document.addEventListener("DOMContentLoaded", () => {
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "../index.html";
    return;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  
  const searchInput = document.getElementById("searchInput");
  const filterBulan = document.getElementById("filterBulan");
  const filterStatus = document.getElementById("filterStatus");
  const resetFilter = document.getElementById("resetFilter");
  const tableBody = document.getElementById("kegiatanTableBody");

  let currentBulan = "Januari";
  let currentStatus = "Semua";
  let currentSearch = "";

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("isLoggedIn");
      window.location.href = "../index.html";
    });
  }

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  const renderTabel = () => {
    if (!tableBody) return;

    let data = window.getDataKegiatanLengkap(currentBulan);

    if (currentSearch) {
      const keyword = currentSearch.toLowerCase();
      data = data.filter(k => 
        k.namaKegiatan.toLowerCase().includes(keyword) || 
        k.kode.toLowerCase().includes(keyword)
      );
    }

    if (currentStatus !== "Semua") {
      data = data.filter(k => k.status.label === currentStatus);
    }

    if (data.length === 0) {
      tableBody.innerHTML = `<tr><td colspan="9" class="text-center p-lg text-muted">Data tidak ditemukan.</td></tr>`;
      return;
    }

    tableBody.innerHTML = data.map((k, index) => `
      <tr>
        <td class="text-center">${index + 1}</td>
        <td class="font-mono text-muted">${k.kode}</td>
        <td class="font-semibold">${k.namaKegiatan}</td>
        <td class="text-right text-currency">${window.formatRupiah(k.pagu)}</td>
        <td class="text-right text-currency">${window.formatRupiah(k.realisasiBulanIni)}</td>
        <td class="text-right text-currency">${window.formatRupiah(k.sisa)}</td>
        <td class="text-right font-semibold">${window.formatPersen(k.persentase)}</td>
        <td class="text-center">
          <span class="badge ${k.status.colorClass}">${k.status.label}</span>
        </td>
        <td class="text-center">
          <a href="detail.html?id=${k.kode}&bulan=${encodeURIComponent(currentBulan)}" class="btn-detail">Detail</a>
        </td>
      </tr>
    `).join("");
  };

  if (searchInput) searchInput.addEventListener("input", (e) => { currentSearch = e.target.value; renderTabel(); });
  if (filterBulan) filterBulan.addEventListener("change", (e) => { currentBulan = e.target.value; renderTabel(); });
  if (filterStatus) filterStatus.addEventListener("change", (e) => { currentStatus = e.target.value; renderTabel(); });
  
  if (resetFilter) {
    resetFilter.addEventListener("click", () => {
      if(searchInput) searchInput.value = "";
      if(filterBulan) filterBulan.value = "Januari";
      if(filterStatus) filterStatus.value = "Semua";
      currentSearch = ""; currentBulan = "Januari"; currentStatus = "Semua";
      renderTabel();
    });
  }

  renderTabel();
});