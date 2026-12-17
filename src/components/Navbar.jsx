import { NavLink, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Navbar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">Lucky Block</Link>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        {user && <NavLink to="/lottery">Lottery</NavLink>}
        {user && <NavLink to="/history">History</NavLink>}
        <NavLink to="/announcements">Announcements</NavLink>
        {user && <NavLink to="/profile">Profile</NavLink>}
      </nav>
      <div className="nav-actions">
        {user ? (
          <>
            <span className="nav-balance">{user.balance.toFixed(2)} ETH</span>
            <button className="btn btn-ghost" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn btn-primary">Register</Link>
          </>
        )}
      </div>
    </header>
  );
}
