import { NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";


const Navbar = ({ menuOpen, setMenuOpen }) => {
  const location = useLocation();

  useEffect(() => {setMenuOpen(false)}, [location, setMenuOpen]);

  return (
    <>
      {/* Desktop Navbar */}
      <div className="blog-navbar desktop-navbar">
        <NavLink to="/">All</NavLink>
        <NavLink to="/fullstackdev">Full Stack Development</NavLink>
        <NavLink to="/datascience">Data Science</NavLink>
        <NavLink to="/cybersecurity">Cyber Security</NavLink>
        <NavLink to="/ai">AI</NavLink>
      </div>

      <div
        className={`drawer-overlay ${menuOpen ? "show" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Mobile Drawer */}

      <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <i
            className="fa-solid fa-xmark"
            onClick={() => setMenuOpen(false)}
          ></i>
        </div>

        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          All
        </NavLink>
        <NavLink to="/fullstackdev" onClick={() => setMenuOpen(false)}>
          Full Stack Development
        </NavLink>
        <NavLink to="/datascience" onClick={() => setMenuOpen(false)}>
          Data Science
        </NavLink>
        <NavLink to="/cybersecurity" onClick={() => setMenuOpen(false)}>
          Cyber Security
        </NavLink>
        <NavLink to="/ai" onClick={() => setMenuOpen(false)}>
          AI
        </NavLink>
      </div>
    </>
  );
};

export default Navbar;
