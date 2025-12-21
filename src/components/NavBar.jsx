import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

export default function NavBar() {
  const { role, setRole } = useContext(AppContext);

  return (
    <header className="nav">
      <div className="nav-left">
        <strong>AccelRank</strong>
        <nav className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/leaderboard">Leaderboard</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </div>

      <div className="nav-right">
        <label className="pill">
          Role:
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
        </label>
      </div>
    </header>
  );
}