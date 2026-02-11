import db from "../db.js";

// GET semua nilai
export const getNilai = (req, res) => {
  const sql = `
    SELECT n.id, n.siswa_id, s.nama AS siswa_nama, 
           n.mapel_id, m.nama_mapel,
           n.tugas_harian, n.ulangan_harian, n.uts, n.uas, 
           n.nilai_akhir, n.deskripsi
    FROM nilai n
    LEFT JOIN siswa s ON n.siswa_id = s.id
    LEFT JOIN mapel m ON n.mapel_id = m.id
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

// POST tambah nilai baru
export const createNilai = (req, res) => {
  const { siswa_id, mapel_id, tugas_harian, ulangan_harian, uts, uas, deskripsi } = req.body;

  // Hitung nilai akhir sederhana: rata-rata dari semua komponen
  const nilai_akhir = (
    (parseFloat(tugas_harian || 0) +
     parseFloat(ulangan_harian || 0) +
     parseFloat(uts || 0) +
     parseFloat(uas || 0)) / 4
  ).toFixed(2);

  const sql = `
    INSERT INTO nilai 
      (siswa_id, mapel_id, tugas_harian, ulangan_harian, uts, uas, nilai_akhir, deskripsi) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [siswa_id, mapel_id, tugas_harian, ulangan_harian, uts, uas, nilai_akhir, deskripsi],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({
        id: result.insertId,
        siswa_id,
        mapel_id,
        tugas_harian,
        ulangan_harian,
        uts,
        uas,
        nilai_akhir,
        deskripsi
      });
    }
  );
};
