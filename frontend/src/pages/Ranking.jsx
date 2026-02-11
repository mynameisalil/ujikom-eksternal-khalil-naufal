import { motion } from "framer-motion";
import { Trophy, Medal } from "lucide-react";

const rankingData = [
  { id: 1, nama: "Andi", kelas: "X RPL 1", total_nilai: 890 },
  { id: 2, nama: "Budi", kelas: "X RPL 1", total_nilai: 870 },
  { id: 3, nama: "Citra", kelas: "X RPL 2", total_nilai: 860 },
  { id: 4, nama: "Dewi", kelas: "X RPL 2", total_nilai: 830 },
  { id: 5, nama: "Eka", kelas: "X RPL 3", total_nilai: 800 },
];

export default function Ranking() {
  const podium = rankingData.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-extrabold flex items-center gap-2">
          <Trophy className="text-yellow-500" />
          Ranking Siswa
        </h1>
        <p className="text-gray-500">
          Peringkat siswa berdasarkan total nilai
        </p>
      </motion.div>

      {/* 🏆 PODIUM */}
      <div className="flex justify-center items-end gap-6 mb-12">
        {/* Juara 2 */}
        <PodiumCard
          siswa={podium[1]}
          rank={2}
          height="h-40"
          color="from-gray-300 to-gray-400"
          delay={0.2}
        />

        {/* Juara 1 */}
        <PodiumCard
          siswa={podium[0]}
          rank={1}
          height="h-56"
          color="from-yellow-400 to-yellow-500"
          delay={0}
          winner
        />

        {/* Juara 3 */}
        <PodiumCard
          siswa={podium[2]}
          rank={3}
          height="h-32"
          color="from-amber-500 to-orange-500"
          delay={0.4}
        />
      </div>

      {/* 📊 TABEL RANKING */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-center">Rank</th>
              <th className="p-3 text-left">Nama</th>
              <th className="p-3 text-center">Kelas</th>
              <th className="p-3 text-center">Total Nilai</th>
            </tr>
          </thead>
          <tbody>
            {rankingData.map((siswa, index) => (
              <motion.tr
                key={siswa.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-t hover:bg-indigo-50"
              >
                <td className="p-3 text-center font-bold">
                  {index + 1}
                </td>
                <td className="p-3">{siswa.nama}</td>
                <td className="p-3 text-center">{siswa.kelas}</td>
                <td className="p-3 text-center font-semibold text-indigo-600">
                  {siswa.total_nilai}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= PODIUM CARD ================= */

function PodiumCard({ siswa, rank, height, color, delay, winner }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 120 }}
      className="flex flex-col items-center"
    >
      {/* Nama */}
      <div className="mb-2 text-center">
        <p className="font-bold">{siswa.nama}</p>
        <p className="text-sm text-gray-500">{siswa.kelas}</p>
      </div>

      {/* Podium */}
      <div
        className={`w-32 ${height} rounded-t-xl bg-gradient-to-b ${color} flex items-center justify-center shadow-lg`}
      >
        <div className="text-center text-white">
          {winner ? (
            <Medal className="mx-auto mb-1 h-8 w-8 animate-bounce" />
          ) : (
            <Medal className="mx-auto mb-1 h-6 w-6" />
          )}
          <p className="text-2xl font-extrabold">{rank}</p>
          <p className="text-sm">{siswa.total_nilai}</p>
        </div>
      </div>
    </motion.div>
  );
}
