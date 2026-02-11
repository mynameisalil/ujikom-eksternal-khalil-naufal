import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Siswa from "./pages/Siswa";
import Nilai from "./pages/Nilai";
import Ranking from "./pages/Ranking";

export default function App() {
  return (
    <>
      <Navbar />

      <div className="pt-16 px-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/siswa" element={<Siswa />} />
          <Route path="/nilai" element={<Nilai />} />
          <Route path="/ranking" element={<Ranking />} />
        </Routes>
      </div>
    </>
  );
}