import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        ProjectHub
      </Link>

      <div className="nav-links">

        <NavLink to="/" end>
          Projects
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;
