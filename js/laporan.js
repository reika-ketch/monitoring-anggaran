document.addEventListener("DOMContentLoaded", () => {
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "../index.html";
    return;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  const menuToggle = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  const filterBulan = document.getElementById("filterBulanLaporan");
  const btnPrint = document.getElementById("btnPrint");
  const btnExportPdf = document.getElementById("btnExportPdf");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem("isLoggedIn");
      window.location.href = "../index.html";
    });
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("open");
    });
  }

  const renderLaporan = (bulan) => {
    const ringkasan = window.getRingkasanDashboard(bulan);
    const dataKegiatan = window.getDataKegiatanLengkap(bulan);

    document.getElementById("reportPeriodeText").textContent = `${bulan} 2026`;
    document.getElementById("reportTotalPagu").textContent = window.formatRupiah(ringkasan.totalPagu);
    document.getElementById("reportTotalRealisasi").textContent = window.formatRupiah(ringkasan.totalRealisasi);
    document.getElementById("reportTotalSisa").textContent = window.formatRupiah(ringkasan.sisaAnggaran);
    document.getElementById("reportPersentase").textContent = window.formatPersen(ringkasan.persentaseTotal);

    const tbody = document.getElementById("reportTableBody");
    
    if (dataKegiatan.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center">Data tidak ditemukan.</td></tr>`;
      return;
    }

    tbody.innerHTML = dataKegiatan.map((kegiatan, index) => `
      <tr>
        <td class="text-center">${index + 1}</td>
        <td>${kegiatan.kode}</td>
        <td>${kegiatan.namaKegiatan}</td>
        <td class="text-right">${window.formatRupiah(kegiatan.pagu)}</td>
        <td class="text-right">${window.formatRupiah(kegiatan.realisasiBulanIni)}</td>
        <td class="text-right">${window.formatRupiah(kegiatan.sisa)}</td>
        <td class="text-right">${window.formatPersen(kegiatan.persentase)}</td>
      </tr>
    `).join("");
  };

  if (filterBulan) {
    filterBulan.addEventListener("change", (e) => {
      renderLaporan(e.target.value);
    });
  }

  if (btnPrint) {
    btnPrint.addEventListener("click", () => {
      window.print();
    });
  }

  if (btnExportPdf) {
    btnExportPdf.addEventListener("click", async () => {
      const element = document.getElementById("reportContainer");
      const originalText = btnExportPdf.textContent;

      btnExportPdf.textContent = "Memproses...";
      btnExportPdf.disabled = true;

      try {
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF("p", "mm", "a4");
        
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Laporan_Realisasi_Anggaran_${filterBulan.value}.pdf`);
      } catch (error) {
        console.error("Gagal membuat PDF:", error);
        alert("Terjadi kesalahan saat membuat PDF.");
      } finally {
        btnExportPdf.textContent = originalText;
        btnExportPdf.disabled = false;
      }
    });
  }

  renderLaporan("Januari");
});