import db from "../config/db.js";

export const getRanking = (req, res) => {
  const sql = `
    SELECT 
      s.nama,
      s.kelas,
      ROUND(AVG(n.nilai_akhir),2) AS rata_rata
    FROM nilai n
    JOIN siswa s ON n.siswa_id = s.id
    GROUP BY s.id
    ORDER BY rata_rata DESC
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
