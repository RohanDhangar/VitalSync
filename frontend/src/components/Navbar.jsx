import { NavLink } from "react-router-dom";

function Navbar({ onLogout }) {
  const linkStyle = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition ${isActive
      ? "bg-blue-50 text-blue-700"
      : "text-slate-600 hover:bg-slate-100"
    }`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
            V
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            Vital<span className="text-blue-600">Sync</span>
          </span>
        </NavLink>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/reports" className={linkStyle}>
            Reports
          </NavLink>

          <button
            onClick={onLogout}
            className="ml-1 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
