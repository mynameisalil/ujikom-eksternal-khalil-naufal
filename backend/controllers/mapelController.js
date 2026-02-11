import db from "../config/db.js";

export const getMapel = (req, res) => {
  db.query("SELECT * FROM mapel", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

export const createMapel = (req, res) => {
  const { nama_mapel } = req.body;
  db.query(
    "INSERT INTO mapel (nama_mapel) VALUES (?)",
    [nama_mapel],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Mapel berhasil ditambahkan" });
    }
  );
};
