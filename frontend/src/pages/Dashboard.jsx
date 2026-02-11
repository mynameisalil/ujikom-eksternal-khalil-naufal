import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Users,
  BookOpen,
  BarChart3,
  Trophy,
  ArrowDownCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";

/* ================= COUNT UP ================= */
function CountUp({ value }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const duration = 1200;
    const fps = 60;
    const totalFrames = Math.round((duration / 1000) * fps);
    const increment = value / totalFrames;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 1000 / fps);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
}

/* ================= DATA ================= */
const stats = [
  { label: "Total Siswa", value: 30, icon: Users, accent: "from-indigo-500 to-purple-500" },
  { label: "Total Mapel", value: 10, icon: BookOpen, accent: "from-emerald-500 to-teal-500" },
  { label: "Rata-rata Nilai", value: 82, icon: BarChart3, accent: "from-sky-500 to-blue-500" },
  { label: "Nilai Tertinggi", value: 100, icon: Trophy, accent: "from-amber-500 to-orange-500" },
  { label: "Nilai Terendah", value: 60, icon: ArrowDownCircle, accent: "from-rose-500 to-pink-500" },
  { label: "Siswa Lulus", value: 28, icon: CheckCircle, accent: "from-green-500 to-emerald-500" },
  { label: "Belum Lulus", value: 2, icon: XCircle, accent: "from-red-500 to-rose-500" },
];

/* ================= COMPONENT ================= */
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-extrabold text-slate-900">Dashboard</h1>
        <p className="text-slate-500">Ringkasan data akademik siswa</p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 120 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition"
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.accent}`} />

            <div className="p-6 flex items-center gap-4">
              <div
                className={`rounded-xl p-3 bg-gradient-to-br ${s.accent} text-white shadow-lg`}
              >
                <s.icon className="h-6 w-6" />
              </div>

              <div className="flex-1">
                <p className="text-sm text-slate-500">{s.label}</p>
                <p className="mt-1 text-3xl font-bold text-slate-900">
                  <CountUp value={s.value} />
                </p>
              </div>
            </div>

            {/* glow */}
            <div
              className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full blur-3xl opacity-20 bg-gradient-to-br ${s.accent}`}
            />
          </motion.div>
        ))}
      </div>

      {/* Distribution & Insight */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Distribusi */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm"
        >
          <h2 className="mb-6 text-lg font-semibold text-slate-900">
            Distribusi Nilai
          </h2>

          <div className="space-y-5">
            {[
              { l: "Sangat Baik (100–100)", p: 40 },
              { l: "Baik (80–89)", p: 35 },
              { l: "Cukup (70–79)", p: 15 },
              { l: "Kurang (<70)", p: 10 },
            ].map((d, i) => (
              <div key={d.l}>
                <div className="mb-1 flex justify-between text-sm text-slate-600">
                  <span>{d.l}</span>
                  <span>{d.p}%</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${d.p}%` }}
                    transition={{ delay: i * 0.15, duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Insight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.03 }}
          className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-6 text-white shadow-xl"
        >
          <h3 className="text-lg font-semibold">Insight</h3>
          <p className="mt-3 text-indigo-100 leading-relaxed">
            Mayoritas siswa berada pada kategori <b>Baik – Sangat Baik</b>.
            Fokuskan pendampingan pada kelompok <b>Kurang</b> untuk meningkatkan
            rata-rata nilai keseluruhan.
          </p>
        </motion.div>
      </div>
    </div>
  );
}