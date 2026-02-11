import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, Plus, Trash2 } from "lucide-react";
import api from "../services/api";

export default function Siswa() {
  const [siswa, setSiswa] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/siswa")
      .then((res) => {
        setSiswa(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center mb-6"
      >
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="text-indigo-600" />
            Data Siswa
          </h1>
          <p className="text-gray-500">
            Daftar siswa yang terdaftar
          </p>
        </div>

        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl shadow">
          <Plus size={18} />
          Tambah Siswa
        </button>
      </motion.div>

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow p-6"
      >
        {/* LOADING */}
        {loading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-10 bg-gray-200 rounded animate-pulse"
              />
            ))}
          </div>
        )}

        {/* TABLE */}
        {!loading && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100 text-left text-gray-600">
                  <th className="p-3 rounded-l-xl">No</th>
                  <th className="p-3">Nama</th>
                  <th className="p-3">Kelas</th>
                  <th className="p-3">NIS</th>
                  <th className="p-3 rounded-r-xl text-center">
                    Aksi
                  </th>
                </tr>
              </thead>

              <tbody>
                {siswa.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b hover:bg-slate-50"
                  >
                    <td className="p-3 font-semibold">
                      {index + 1}
                    </td>
                    <td className="p-3">{item.nama}</td>
                    <td className="p-3">
                      <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 text-sm">
                        {item.kelas}
                      </span>
                    </td>
                    <td className="p-3">{item.nis}</td>
                    <td className="p-3 text-center">
                      <button className="text-red-500 hover:text-red-700">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>

            {/* EMPTY */}
            {siswa.length === 0 && (
              <p className="text-center text-gray-500 py-6">
                Data siswa belum tersedia
              </p>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
