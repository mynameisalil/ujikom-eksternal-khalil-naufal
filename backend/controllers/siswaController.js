import db from "../db.js";

export const getSiswa = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM siswa");
    res.json(rows);
  } catch (error) {
    console.error("ERROR GET SISWA:", error);
    res.status(500).json({ message: "Gagal mengambil data siswa" });
  }
};
export const createSiswa = async (req, res) => {
  try {
    const { nis, nama, kelas } = req.body;

    if (!nis || !nama || !kelas) {
      return res.status(400).json({ message: "Data tidak lengkap" });
    }

    await db.query(
      "INSERT INTO siswa (nis, nama, kelas) VALUES (?, ?, ?)",
      [nis, nama, kelas]
    );

    res.json({ message: "Siswa berhasil ditambahkan" });
  } catch (error) {
    console.error("ERROR CREATE SISWA:", error);
    res.status(500).json({ message: "Gagal menambahkan siswa" });
  }
};
export const updateSiswa = async (req, res) => {
  try {
    const { id } = req.params;
    const { nis, nama, kelas } = req.body;

    await db.query(
      "UPDATE siswa SET nis=?, nama=?, kelas=? WHERE id=?",
      [nis, nama, kelas, id]
    );

    res.json({ message: "Siswa berhasil diupdate" });
  } catch (error) {
    console.error("ERROR UPDATE SISWA:", error);
    res.status(500).json({ message: "Gagal update siswa" });
  }
};

export const deleteSiswa = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM siswa WHERE id=?", [id]);
    res.json({ message: "Siswa berhasil dihapus" });
  } catch (error) {
    console.error("ERROR DELETE SISWA:", error);
    res.status(500).json({ message: "Gagal hapus siswa" });
  }
};
