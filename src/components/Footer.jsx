import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Lucky Block. Demo project, no real money involved.</p>
      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/announcements">Announcements</Link>
        <Link to="/login">Login</Link>
      </div>
    </footer>
  );
}
