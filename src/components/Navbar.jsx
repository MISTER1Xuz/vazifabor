import { Link, useLocation } from "react-router-dom";

export default function Navbar({ user, onLogout, cartCount, onOpenCart, pendingCount }) {
  const location = useLocation();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        🚘 Avto<span>Ijara</span>
      </Link>

      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Katalog
        </Link>

        <Link to="/add" className={location.pathname === "/add" ? "active" : ""}>
          {user.role === "admin" ? "+ Mashina qo'shish" : "+ Mashina taklif qilish"}
        </Link>

        {user.role === "admin" && (
          <Link to="/admin" className={location.pathname === "/admin" ? "active" : ""}>
            Admin Panel {pendingCount > 0 && <span className="badge">{pendingCount}</span>}
          </Link>
        )}
      </div>

      <div className="nav-actions">
        <button className="cart-btn" onClick={onOpenCart}>
          🛒 Savat ({cartCount})
        </button>

        <div className="user-pill">
          <span>{user.role === "admin" ? "👑" : "👤"} {user.name}</span>
          <button onClick={onLogout} className="logout-btn">Chiqish</button>
        </div>
      </div>
    </nav>
  );
}
