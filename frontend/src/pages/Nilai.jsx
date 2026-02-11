import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileText, FileSpreadsheet } from "lucide-react";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export default function Nilai() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/nilai")
      .then((res) => setData(res.data))
      .catch(() => {
        // fallback demo
        setData([
          { nama: "Andi", kelas: "X RPL 1", mapel: "Matematika", nilai: 90 },
          { nama: "Budi", kelas: "X RPL 1", mapel: "Bahasa Indonesia", nilai: 82 },
          { nama: "Citra", kelas: "X RPL 2", mapel: "IPA", nilai: 65 },
          { nama: "Dewi", kelas: "X RPL 2", mapel: "IPS", nilai: 92 },
        ]);
      });
  }, []);

  // warna nilai
  const nilaiColor = (nilai) => {
    if (nilai >= 85) return "text-green-600 bg-green-50";
    if (nilai >= 70) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  // export PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Laporan Nilai Siswa", 14, 15);

    autoTable(doc, {
      startY: 20,
      head: [["No", "Nama", "Kelas", "Mapel", "Nilai"]],
      body: data.map((d, i) => [i + 1, d.nama, d.kelas, d.mapel, d.nilai]),
    });

    doc.save("laporan-nilai.pdf");
  };

  // export Excel
  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(
      data.map((d, i) => ({
        No: i + 1,
        Nama: d.nama,
        Kelas: d.kelas,
        Mapel: d.mapel,
        Nilai: d.nilai,
      }))
    );

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Nilai");
    XLSX.writeFile(wb, "laporan-nilai.xlsx");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Data Nilai</h1>
        <p className="text-slate-500">Daftar nilai siswa</p>
      </div>

      {/* Button */}
      <div className="mb-4 flex gap-3">
        <button
          onClick={exportPDF}
          className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
        >
          <FileText size={18} /> Export PDF
        </button>

        <button
          onClick={exportExcel}
          className="flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-white hover:bg-green-600"
        >
          <FileSpreadsheet size={18} /> Export Excel
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl bg-white shadow">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-left">
            <tr>
              <th className="px-4 py-3">No</th>
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">Kelas</th>
              <th className="px-4 py-3">Mapel</th>
              <th className="px-4 py-3">Nilai</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b last:border-0 hover:bg-slate-50"
              >
                <td className="px-4 py-3">{i + 1}</td>
                <td className="px-4 py-3 font-medium">{d.nama}</td>
                <td className="px-4 py-3">{d.kelas}</td>
                <td className="px-4 py-3">{d.mapel}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${nilaiColor(d.nilai)}`}
                  >
                    {d.nilai}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {data.length === 0 && (
          <div className="p-6 text-center text-slate-500">
            Data belum tersedia
          </div>
        )}
      </div>
    </div>
  );
}
