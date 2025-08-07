document.getElementById("exportExcel").addEventListener("click", exportToExcel);
document.getElementById("exportPDF").addEventListener("click", exportToPDF);

// === Export ke Excel ===
function exportToExcel() {
  const data = JSON.parse(localStorage.getItem("airdrop_data")) || [];
  if (data.length === 0) return alert("Tidak ada data untuk diexport.");

  const sheetData = data.map(item => ({
    Project: item.project,
    Kategori: item.category,
    Status: item.status,
    Wallet: item.wallet,
    Source: item.source,
    Reward: item.reward,
    Cost: item.cost,
    Net: item.net,
    Tanggal: item.date,
    Note: item.note
  }));

  const worksheet = XLSX.utils.json_to_sheet(sheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Airdrop");

  XLSX.writeFile(workbook, "airdrop_data.xlsx");
}

// === Export ke PDF ===
function exportToPDF() {
  const target = document.querySelector("#airdrop-table");
  if (!target) return alert("Tabel tidak ditemukan.");

  html2canvas(target).then(canvas => {
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jspdf.jsPDF({
      orientation: "landscape",
      unit: "px",
      format: "a4",
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);

    const x = (pageWidth - imgWidth * ratio) / 2;
    const y = 20;

    pdf.addImage(imgData, "PNG", x, y, imgWidth * ratio, imgHeight * ratio);
    pdf.save("airdrop_data.pdf");
  });
}