import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <h1 className="font-bold text-lg">Raport Siswa</h1>

        <div className="flex gap-6 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "underline" : "hover:underline"
            }
          >
            Dashboard
          </NavLink>

          <NavLink to="/siswa" className="hover:underline">
            Siswa
          </NavLink>

          <NavLink to="/nilai" className="hover:underline">
            Nilai
          </NavLink>

          <NavLink to="/ranking" className="hover:underline">
            Ranking
          </NavLink>
        </div>
      </div>
    </nav>
  );
}