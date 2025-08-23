import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  padding: "8px 10px",
  borderRadius: "8px",
  background: isActive ? "white" : "transparent",
  color: isActive ? "#111827" : "white",
});

export default function Navbar() {
  return (
    <nav className="nav">
      <div style={{ fontWeight: 800 }}>📚 Online Library</div>
      <div style={{ flex: 1 }} />
      <NavLink to="/" style={linkStyle}>Home</NavLink>
      <NavLink to="/books/Fiction" style={linkStyle}>Browse Books</NavLink>
      <NavLink to="/add" style={linkStyle}>Add Book</NavLink>
    </nav>
  );
}
