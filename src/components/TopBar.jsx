import { NavLink, Link } from "react-router-dom";

const TopBar = () => (
  <header className="top-bar">
    <Link to="/" className="brand-mark">
      GameVault
    </Link>
    <nav className="top-nav">
      <NavLink to="/" end>
        Shelf
      </NavLink>
    </nav>
  </header>
);

export default TopBar;
